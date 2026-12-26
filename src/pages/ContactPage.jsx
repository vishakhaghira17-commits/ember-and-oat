import { useState } from 'react';
import { FAQS } from '../data/site';
import { useStore } from '../context/StoreContext';
import { validateEmail, validateRequired } from '../utils/validation';
import CafeMap from '../components/CafeMap';

export default function ContactPage() {
  const { showToast, sendMessage } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General question');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {
      name: validateRequired(name),
      email: validateEmail(email),
      message: validateRequired(message),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      showToast('Please fill in your name, email, and message.', 'cup');
      return;
    }

    setSending(true);
    try {
      const res = await sendMessage({ name, email, topic, message });
      if (!res.ok) {
        showToast(res.error || 'Could not send message. Please try again.', 'cup');
        return;
      }
      showToast('Message sent! We reply within a day.', 'cup');
      setName('');
      setEmail('');
      setTopic('General question');
      setMessage('');
      setErrors({});
    } catch {
      showToast('Network error while sending message.', 'cup');
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <div className="page-title">
        <div className="wrap">
          <span className="eyebrow">Say Hello</span>
          <h1>Contact</h1>
          <p>Questions, catering or feedback. We read everything.</p>
        </div>
      </div>

      <section style={{ paddingTop: 40 }}>
        <div className="wrap two reveal">
          <form className="panel stack" onSubmit={handleSubmit} noValidate>
            <h3>Send a message</h3>
            <div className="cols">
              <label className="f">
                Name
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={errors.name ? 'bad' : ''}
                />
                {errors.name && <span className="err">{errors.name}</span>}
              </label>
              <label className="f">
                Email
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={errors.email ? 'bad' : ''}
                />
                {errors.email && <span className="err">{errors.email}</span>}
              </label>
            </div>
            <label className="f">
              Topic
              <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                <option>General question</option>
                <option>Catering inquiry</option>
                <option>Feedback</option>
              </select>
            </label>
            <label className="f">
              Message
              <textarea
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={errors.message ? 'bad' : ''}
              />
              {errors.message && <span className="err">{errors.message}</span>}
            </label>
            <button className="btn" type="submit" disabled={sending}>
              {sending ? 'Sending…' : 'Send message'}
            </button>
          </form>

          <div className="stack">
            <CafeMap compact />
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap reveal" style={{ maxWidth: 760 }}>
          <h2 style={{ marginBottom: 18 }}>Good to know</h2>
          {FAQS.map((faq) => (
            <details key={faq.q}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
