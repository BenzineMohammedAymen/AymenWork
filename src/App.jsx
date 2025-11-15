import React, { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import "./App.css";
import AdminDashboard from "./AdminDashboard";

export default function App() {
  const [selectedService, setSelectedService] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    title: "",
    field: "",
    specialty: "",
    level: "",
    professor: "",
    members: "",
    print: false,
    format: "Word + PDF",
    ficheTD: false,
    deliveryDate: "",
  });

  const [sent, setSent] = useState(false);
  const [adminAuth, setAdminAuth] = useState(false);
  const navigate = useNavigate();

  const services = [
    { name: "بحث جامعي", icon: "📚", available: true },
    { name: "تصميم Canva", icon: "🎨", available: false },
    { name: "مواقع وتطبيقات", icon: "💻", available: false },
    { name: "بوسترات وإعلانات", icon: "🖼️", available: false },
    { name: "خدمات أخرى", icon: "🧰", available: false },
  ];

  // 🎨 Dark mode
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem("app_dark_mode");
      return saved ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    try {
      localStorage.setItem("app_dark_mode", JSON.stringify(dark));
    } catch {}
  }, [dark]);

  // 📤 إرسال البيانات إلى Google Sheet
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSent(true);
    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbz7sZNvIZPOr4namW3W1MVlKxiBaiQQ8JNQ6AhJiU6QhJ3fyD1bpos7K79ceaJszjWfLw/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );
      alert("✅ تم إرسال الطلب بنجاح!");
    } catch {
      alert("❌ حدث خطأ أثناء الإرسال!");
    } finally {
      setSent(false);
      setSelectedService(null);
      setFormData({
        name: "",
        phone: "",
        title: "",
        field: "",
        specialty: "",
        level: "",
        professor: "",
        members: "",
        print: false,
        format: "Word + PDF",
        ficheTD: false,
        deliveryDate: "",
      });
    }
  };

  // 🔐 صفحة تسجيل الأدمن
  const AdminLogin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
      e.preventDefault();
      if (email === "aymenwork2025@gmail.com" && password === "Aymen30@30") {
        setAdminAuth(true);
        navigate("/admin");
      } else {
        alert("❌ معلومات الدخول غير صحيحة");
      }
    };

    return (
      <div className="login-container">
        <h2>تسجيل دخول الأدمن</h2>
        <form onSubmit={handleLogin} className="login-form">
          <input
            type="email"
            placeholder="البريد الإلكتروني"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="كلمة المرور"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="login-btn">
            تسجيل الدخول
          </button>
        </form>
      </div>
    );
  };

  return (
    <Routes>
      {/* الصفحة الرئيسية */}
      <Route
        path="/"
        element={
          <div className="app" dir="rtl">
            <div className="topbar">
              <div className="brand">
                <div className="logo">🎓</div>
                <div>
                  <div className="brand-title">خدمات الطلبة</div>
                  <div className="brand-sub">جودة — سرعة — اتقان</div>
                </div>
              </div>

              <div className="top-actions">
                <button
                  className="theme-toggle"
                  onClick={() => setDark((d) => !d)}
                  aria-label="تبديل الوضع"
                >
                  {dark ? "☀️" : "🌙"}
                </button>

                <button
                  className="admin-btn"
                  onClick={() => navigate("/admin-login")}
                >
                  🧑‍💼 الأدمن
                </button>
              </div>
            </div>

            <div className="main-card">
              {!selectedService ? (
                <div className="home">
                  <h1 className="main-title">🚀 خدماتنا الأكاديمية</h1>
                  <p className="main-subtitle">اختر نوع الخدمة التي تناسبك ✨</p>

                  <div className="services">
                    {services.map((s, i) => (
                      <button
                        key={i}
                        className={`service-btn ${s.available ? "" : "disabled"}`}
                        onClick={() => s.available && setSelectedService(s.name)}
                      >
                        <div className="service-left">
                          <span className="icon">{s.icon}</span>
                        </div>
                        <div className="service-right">
                          <span className="label">{s.name}</span>
                          {!s.available && <span className="soon">قريباً 🔒</span>}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="form-section">
                  <div className="form-header">
                    <button
                      className="back"
                      onClick={() => setSelectedService(null)}
                    >
                      ← رجوع
                    </button>
                    <h2 className="form-title">📘 طلب خدمة: {selectedService}</h2>
                  </div>

                  <form onSubmit={handleSubmit} className="form">
                    <div className="field">
                      <label>👤 الاسم واللقب</label>
                      <input
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                    </div>

                    <div className="field">
                      <label>📱 رقم الهاتف</label>
                      <input
                        type="tel"
                        placeholder="مثال: 06xxxxxxxx"
                        pattern="^(05|06|07)[0-9]{8}$"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                      />
                    </div>

                    <div className="field">
                      <label>📄 عنوان البحث</label>
                      <input
                        required
                        value={formData.title}
                        onChange={(e) =>
                          setFormData({ ...formData, title: e.target.value })
                        }
                      />
                    </div>

                    <div className="grid-2">
                      <div className="field">
                        <label>📘 المقياس</label>
                        <input
                          required
                          value={formData.field}
                          onChange={(e) =>
                            setFormData({ ...formData, field: e.target.value })
                          }
                        />
                      </div>

                      <div className="field">
                        <label>🎓 التخصص</label>
                        <input
                          required
                          value={formData.specialty}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              specialty: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>

                    <div className="field">
                      <label>📅 المستوى الدراسي</label>
                      <select
                        required
                        value={formData.level}
                        onChange={(e) =>
                          setFormData({ ...formData, level: e.target.value })
                        }
                      >
                        <option value="">اختر المستوى</option>
                        <option>1 ليسانس</option>
                        <option>2 ليسانس</option>
                        <option>3 ليسانس</option>
                        <option>1 ماستر</option>
                        <option>2 ماستر</option>
                      </select>
                    </div>

                    <div className="grid-2">
                      <div className="field">
                        <label>🧑‍🏫 اسم الأستاذ (اختياري)</label>
                        <input
                          value={formData.professor}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              professor: e.target.value,
                            })
                          }
                        />
                      </div>

                      <div className="field">
                        <label>👥 أعضاء البحث (اختياري)</label>
                        <input
                          value={formData.members}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              members: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>

                    <div className="checkbox">
                      <label>
                        <input
                          type="checkbox"
                          checked={formData.print}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              print: e.target.checked,
                            })
                          }
                        />
                        هل تحتاج طباعة؟
                      </label>
                    </div>

                    <div className="field">
                      <label>🗂️ صيغة التسليم</label>
                      <select
                        value={formData.format}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            format: e.target.value,
                          })
                        }
                      >
                        <option>Word + PDF</option>
                        <option>PowerPoint</option>
                        <option>Word + PDF + PowerPoint</option>
                      </select>
                    </div>

                    <div className="checkbox">
                      <label>
                        <input
                          type="checkbox"
                          checked={formData.ficheTD}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              ficheTD: e.target.checked,
                            })
                          }
                        />
                        إنشاء Fiche TD (مطوية)
                      </label>
                    </div>

                    <div className="field">
                      <label>⏰ تاريخ الاستلام</label>
                      <input
                        type="date"
                        required
                        value={formData.deliveryDate}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            deliveryDate: e.target.value,
                          })
                        }
                      />
                    </div>

                    <button className="submit" disabled={sent}>
                      {sent ? "⏳ جاري الإرسال..." : "✅ إرسال الطلب"}
                    </button>
                  </form>
                </div>
              )}
            </div>

            <footer className="footer">
              <small>نسخة تجريبية — Developed by Benzine Mohammed Aymen</small>
            </footer>
          </div>
        }
      />

      {/* صفحة تسجيل الأدمن */}
      <Route path="/admin-login" element={<AdminLogin />} />

      {/* لوحة الأدمن */}
      <Route
        path="/admin"
        element={adminAuth ? <AdminDashboard /> : <h2>🚫 دخول غير مصرح</h2>}
      />
    </Routes>
  );
}
