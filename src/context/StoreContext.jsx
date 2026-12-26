import { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { MENU } from '../data/menu';
import { useLocalStorage } from '../hooks/useLocalStorage';

const StoreContext = createContext(null);

function getInitialMotion() {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  return true;
}

function mapMenuRow(row) {
  return {
    id: row.id,
    n: row.name,
    c: row.category,
    p: Number(row.price),
    kcal: Number(row.kcal || 0),
    prepTime: row.prep_time || '4 min',
    d: Array.isArray(row.dietary_tags) ? row.dietary_tags : [],
    badge: row.badge || null,
    img: row.img_url,
    t: row.short_desc,
    details: row.details || row.short_desc,
    ingredients: Array.isArray(row.ingredients) ? row.ingredients : [],
    recipe: Array.isArray(row.recipe) ? row.recipe : [],
    pairings: Array.isArray(row.pairings) ? row.pairings : [],
  };
}

function makeOrderCode() {
  return 'EO' + Date.now().toString().slice(-6);
}

function makeUuid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function StoreProvider({ children }) {
  const [menuItems, setMenuItems] = useState(MENU);
  const [menuLoading, setMenuLoading] = useState(true);
  const [cartItems, setCartItems] = useLocalStorage('cart', []);
  const [wishlist, setWishlist] = useLocalStorage('wish', []);
  const [orders, setOrders] = useLocalStorage('orders', []);
  const [reservations, setReservations] = useLocalStorage('res', []);
  const [workshops, setWorkshops] = useLocalStorage('workshops', []);
  const [workshopBookings, setWorkshopBookings] = useState([]);
  const [authUser, setAuthUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [motionEnabled, setMotionEnabled] = useLocalStorage('motion', getInitialMotion());
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastKind, setToastKind] = useState('cup');
  const [toastVisible, setToastVisible] = useState(false);
  const [cartBump, setCartBump] = useState(0);
  const [pawStamp, setPawStamp] = useState(null);
  const [burst, setBurst] = useState(null);

  const toastTimer = useRef(null);
  const pawTimer = useRef(null);
  const burstTimer = useRef(null);

  useEffect(() => {
    document.body.classList.toggle('motion-off', !motionEnabled);
  }, [motionEnabled]);

  useEffect(() => {
    return () => {
      clearTimeout(toastTimer.current);
      clearTimeout(pawTimer.current);
      clearTimeout(burstTimer.current);
    };
  }, []);

  // 1. Fetch live menu_items from Supabase (silent fallback to local MENU if unavailable)
  const refreshMenu = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('menu_items')
        .select('*')
        .eq('is_available', true)
        .order('sort_order', { ascending: true });

      if (!error && Array.isArray(data) && data.length > 0) {
        setMenuItems(data.map(mapMenuRow));
      }
    } catch {
      // Silent fallback keeps local MENU intact so UI never breaks
    } finally {
      setMenuLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshMenu();
  }, [refreshMenu]);

  // Helper: fetch logged-in user's real orders, reservations, and workshops from Supabase
  const refreshUserHistory = useCallback(
    async (uid) => {
      if (!uid) return;
      try {
        const [ordersRes, resRes, workRes] = await Promise.all([
          supabase
            .from('orders')
            .select('*, order_items(*)')
            .eq('user_id', uid)
            .order('created_at', { ascending: false }),
          supabase
            .from('reservations')
            .select('*')
            .eq('user_id', uid)
            .order('created_at', { ascending: false }),
          supabase
            .from('workshop_bookings')
            .select('*')
            .eq('user_id', uid)
            .order('created_at', { ascending: false }),
        ]);

        if (!ordersRes.error && Array.isArray(ordersRes.data)) {
          const mappedOrders = ordersRes.data.map((o) => ({
            id: o.order_code,
            dbId: o.id,
            total: Number(o.total),
            mode: o.mode,
            status: o.status,
            at: new Date(o.created_at).toLocaleDateString(),
            items: (o.order_items || []).map((li) => ({
              key: `${li.menu_item_id || li.item_name}${li.options || ''}`,
              id: li.menu_item_id,
              name: li.item_name,
              price: Number(li.unit_price),
              qty: Number(li.qty),
              opts: li.options || '',
            })),
          }));
          setOrders(mappedOrders);
        }

        if (!resRes.error && Array.isArray(resRes.data)) {
          const mappedRes = resRes.data.map((r) => ({
            id: r.id,
            date: r.res_date,
            time: r.res_time,
            party: r.party_size,
            seat: r.seating,
            name: r.guest_name,
            email: r.guest_email || '',
            phone: r.guest_phone,
            notes: r.special_requests || '',
            status: r.status,
          }));
          setReservations(mappedRes);
        }

        if (!workRes.error && Array.isArray(workRes.data)) {
          setWorkshopBookings(workRes.data);
          setWorkshops(
            workRes.data.filter((w) => w.status === 'reserved').map((w) => w.workshop_id)
          );
        }
      } catch {
        // Keep existing cached state if network hiccups
      }
    },
    [setOrders, setReservations, setWorkshops]
  );

  // 2. Listen to real Supabase Auth session
  useEffect(() => {
    let active = true;
    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!active) return;
        const u = data?.session?.user || null;
        setAuthUser(u);
        if (u) refreshUserHistory(u.id);
      })
      .finally(() => {
        if (active) setAuthLoading(false);
      });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const u = session?.user || null;
      setAuthUser(u);
      if (u) {
        refreshUserHistory(u.id);
      }
    });

    return () => {
      active = false;
      listener?.subscription?.unsubscribe();
    };
  }, [refreshUserHistory]);

  const showToast = useCallback((message, kind = 'cup') => {
    setToastMsg(message);
    setToastKind(kind);
    setToastVisible(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastVisible(false), 2800);
  }, []);

  const triggerBurst = useCallback(
    (kind = 'confetti', origin = null) => {
      if (!motionEnabled) return;
      const x = origin?.x ?? (typeof window !== 'undefined' ? window.innerWidth / 2 : 500);
      const y = origin?.y ?? (typeof window !== 'undefined' ? window.innerHeight * 0.42 : 300);
      setBurst({ id: Date.now() + Math.random(), kind, x, y });
      clearTimeout(burstTimer.current);
      burstTimer.current = setTimeout(() => setBurst(null), 1300);
    },
    [motionEnabled]
  );

  const toggleMotion = useCallback(() => {
    setMotionEnabled((prev) => {
      const next = !prev;
      showToast(next ? 'Playful motion is back on!' : 'Calm mode on — animations paused.', 'bear');
      return next;
    });
  }, [setMotionEnabled, showToast]);

  // Auth actions
  const signUp = useCallback(
    async (fullName, email, password) => {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: { full_name: fullName.trim() },
        },
      });
      if (error) return { ok: false, error: error.message };
      if (data.session?.user) {
        setAuthUser(data.session.user);
        showToast(`Welcome, ${fullName.trim()}!`, 'cup');
        return { ok: true, needsConfirm: false };
      }
      showToast('Account created! Please check your email to confirm.', 'cup');
      return { ok: true, needsConfirm: true };
    },
    [showToast]
  );

  const signIn = useCallback(
    async (email, password) => {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) return { ok: false, error: error.message };
      setAuthUser(data.user);
      if (data.user) await refreshUserHistory(data.user.id);
      showToast('Signed in!', 'cup');
      return { ok: true };
    },
    [refreshUserHistory, showToast]
  );

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    setAuthUser(null);
    setOrders([]);
    setReservations([]);
    setWorkshops([]);
    setWorkshopBookings([]);
    showToast('Signed out.', 'cup');
  }, [setOrders, setReservations, setWorkshops, showToast]);

  const addToCart = useCallback(
    (item) => {
      setCartItems((prev) => {
        const idx = prev.findIndex((i) => i.key === item.key);
        if (idx > -1) {
          const next = [...prev];
          next[idx] = { ...next[idx], qty: next[idx].qty + item.qty };
          return next;
        }
        return [...prev, item];
      });
      setCartBump((n) => n + 1);
      if (motionEnabled) {
        setPawStamp({ id: Date.now(), name: item.name });
        clearTimeout(pawTimer.current);
        pawTimer.current = setTimeout(() => setPawStamp(null), 950);
      }
    },
    [setCartItems, motionEnabled]
  );

  const updateCartQty = useCallback(
    (index, delta) => {
      setCartItems((prev) => {
        const next = [...prev];
        const qty = next[index].qty + delta;
        if (qty < 1) {
          next.splice(index, 1);
        } else {
          next[index] = { ...next[index], qty };
        }
        return next;
      });
      if (delta > 0) setCartBump((n) => n + 1);
    },
    [setCartItems]
  );

  const removeFromCart = useCallback(
    (index) => {
      setCartItems((prev) => prev.filter((_, i) => i !== index));
    },
    [setCartItems]
  );

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, [setCartItems]);

  const toggleWishlist = useCallback(
    (id) => {
      setWishlist((prev) => {
        const exists = prev.includes(id);
        showToast(
          exists ? 'Removed from favorites.' : 'Saved to your favorites!',
          exists ? 'cup' : 'heart'
        );
        return exists ? prev.filter((item) => item !== id) : [...prev, id];
      });
    },
    [setWishlist, showToast]
  );

  // 3. Place Order into Supabase (orders + order_items) — works for guests AND signed-in users!
  const placeOrder = useCallback(
    async ({
      name,
      phone,
      email,
      mode,
      pickupTime,
      address,
      payment,
      promoCode,
      subtotal,
      discount,
      deliveryFee,
      total,
    }) => {
      const orderId = makeUuid();
      const orderCode = makeOrderCode();

      const { error: orderError } = await supabase.from('orders').insert({
        id: orderId,
        order_code: orderCode,
        user_id: authUser?.id || null,
        customer_name: name.trim(),
        customer_phone: phone.trim(),
        customer_email: email.trim(),
        mode,
        pickup_time: mode === 'pickup' ? pickupTime : null,
        delivery_address: mode === 'delivery' ? address.trim() : null,
        payment_method: payment,
        promo_code: promoCode || null,
        subtotal,
        discount,
        delivery_fee: deliveryFee,
        total,
        status: 'preparing',
      });

      if (orderError) {
        return { ok: false, error: orderError.message };
      }

      const itemRows = cartItems.map((i) => ({
        order_id: orderId,
        menu_item_id: menuItems.some((m) => m.id === i.id) ? i.id : null,
        item_name: i.name,
        unit_price: i.price,
        qty: i.qty,
        options: i.opts || '',
      }));

      const { error: itemsError } = await supabase.from('order_items').insert(itemRows);
      if (itemsError) {
        return { ok: false, error: itemsError.message };
      }

      const localOrder = {
        id: orderCode,
        dbId: orderId,
        items: cartItems,
        total,
        mode,
        status: 'preparing',
        at: new Date().toLocaleDateString(),
      };
      setOrders((prev) => [localOrder, ...prev]);
      setCartItems([]);
      triggerBurst('confetti');
      if (authUser?.id) {
        refreshUserHistory(authUser.id);
      }
      return { ok: true, order: localOrder };
    },
    [authUser, cartItems, menuItems, setOrders, setCartItems, triggerBurst, refreshUserHistory]
  );

  // 4. Table Reservation with double-booking check against Supabase + local state
  const addReservation = useCallback(
    async ({ date, time, party, seat, name, email = '', phone, notes = '' }) => {
      // Check double-booking for same date + time + seating
      const localConflict = reservations.some(
        (r) => r.date === date && r.time === time && r.seat === seat && r.status !== 'cancelled'
      );
      if (localConflict) {
        return {
          ok: false,
          error: `A ${seat} table at ${time} on ${date} is already booked. Please choose another slot.`,
        };
      }

      const { data: isBooked, error: rpcError } = await supabase.rpc('is_slot_booked', {
        p_date: date,
        p_time: time,
        p_seating: seat,
      });

      if (!rpcError && isBooked === true) {
        return {
          ok: false,
          error: `Sorry! The ${seat} table at ${time} on ${date} is already reserved. Try another slot.`,
        };
      }

      if (rpcError) {
        // Fallback check for signed-in users' own bookings if RPC is unavailable
        const { data: existing, error: checkError } = await supabase
          .from('reservations')
          .select('id')
          .eq('res_date', date)
          .eq('res_time', time)
          .eq('seating', seat)
          .neq('status', 'cancelled')
          .limit(1);

        if (!checkError && Array.isArray(existing) && existing.length > 0) {
          return {
            ok: false,
            error: `Sorry! The ${seat} table at ${time} on ${date} is already reserved. Try another slot.`,
          };
        }
      }

      const trimmedEmail = email?.trim() || '';
      const trimmedNotes = notes?.trim() || '';

      const { error: insertError } = await supabase.from('reservations').insert({
        user_id: authUser?.id || null,
        res_date: date,
        res_time: time,
        party_size: party,
        seating: seat,
        guest_name: name.trim(),
        guest_email: trimmedEmail || null,
        guest_phone: phone.trim(),
        special_requests: trimmedNotes,
        status: 'confirmed',
      });

      if (insertError) {
        return { ok: false, error: insertError.message };
      }

      const localEntry = {
        date,
        time,
        party,
        seat,
        name: name.trim(),
        email: trimmedEmail,
        phone: phone.trim(),
        notes: trimmedNotes,
        status: 'confirmed',
      };
      setReservations((prev) => [localEntry, ...prev]);
      triggerBurst('confetti');
      if (authUser?.id) {
        refreshUserHistory(authUser.id);
      }
      return { ok: true, entry: localEntry };
    },
    [authUser, reservations, setReservations, triggerBurst, refreshUserHistory]
  );

  const cancelReservation = useCallback(
    async (reservation) => {
      if (authUser?.id && reservation?.id) {
        const { error } = await supabase
          .from('reservations')
          .update({ status: 'cancelled' })
          .eq('id', reservation.id)
          .eq('user_id', authUser.id);
        if (error) return { ok: false, error: error.message };
      }

      setReservations((prev) =>
        prev.map((r) => {
          const match =
            (reservation?.id && r.id === reservation.id) ||
            (!reservation?.id &&
              r.date === reservation.date &&
              r.time === reservation.time &&
              r.seat === reservation.seat);
          return match ? { ...r, status: 'cancelled' } : r;
        })
      );
      return { ok: true };
    },
    [authUser, setReservations]
  );

  // 5. Workshop Bookings (Baker's Diary)
  const reserveWorkshop = useCallback(
    async (course) => {
      const { error } = await supabase.from('workshop_bookings').insert({
        user_id: authUser?.id || null,
        workshop_id: course.id,
        workshop_title: course.title,
        schedule: course.when,
        fee: course.fee,
        guest_email: authUser?.email || null,
        status: 'reserved',
      });

      if (error) return { ok: false, error: error.message };

      setWorkshops((prev) => (prev.includes(course.id) ? prev : [...prev, course.id]));
      if (authUser?.id) {
        refreshUserHistory(authUser.id);
      }
      triggerBurst('confetti');
      return { ok: true };
    },
    [authUser, setWorkshops, refreshUserHistory, triggerBurst]
  );

  const cancelWorkshop = useCallback(
    async (courseId, bookingId = null) => {
      if (authUser?.id) {
        let query = supabase
          .from('workshop_bookings')
          .delete()
          .eq('user_id', authUser.id);
        if (bookingId) {
          query = query.eq('id', bookingId);
        } else {
          query = query.eq('workshop_id', courseId);
        }
        const { error } = await query;
        if (error) return { ok: false, error: error.message };
      }
      setWorkshops((prev) => prev.filter((id) => id !== courseId));
      setWorkshopBookings((prev) =>
        bookingId
          ? prev.filter((w) => w.id !== bookingId)
          : prev.filter((w) => w.workshop_id !== courseId)
      );
      return { ok: true };
    },
    [authUser, setWorkshops]
  );

  // 6. Contact Form messages
  const sendMessage = useCallback(async ({ name, email, topic, message }) => {
    const { error } = await supabase.from('messages').insert({
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }, []);

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.qty * item.price, 0);

  return (
    <StoreContext.Provider
      value={{
        menuItems,
        menuLoading,
        refreshMenu,
        cartItems,
        cartCount,
        cartTotal,
        cartOpen,
        setCartOpen,
        cartBump,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        wishlist,
        toggleWishlist,
        orders,
        placeOrder,
        reservations,
        addReservation,
        cancelReservation,
        workshops,
        workshopBookings,
        reserveWorkshop,
        cancelWorkshop,
        sendMessage,
        user: authUser?.email || null,
        authUser,
        authLoading,
        signUp,
        signIn,
        signOut,
        refreshUserHistory,
        toastMsg,
        toastKind,
        toastVisible,
        showToast,
        pawStamp,
        burst,
        triggerBurst,
        motionEnabled,
        toggleMotion,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
