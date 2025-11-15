import React, { useEffect, useState } from "react";
import "./AdminDashboard.css";
import {
  ClipboardList,
  CheckCircle,
  Clock,
  DollarSign,
  FileText,
  Moon,
  Sun,
  CalendarDays,
} from "lucide-react";

const SHEET_URL =
  "https://opensheet.elk.sh/1ckjh_DwGYlx1iqw6mXn202IHLzg_nogdyJsM8_FK1SI/Sheet1";

const AdminDashboard = () => {
  const [data, setData] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await fetch(SHEET_URL);
    const json = await res.json();
    setData(json);
  };

  // إحصائيات
  const total = data.length;
  const completed = data.filter((d) => d.Status === "منجز").length;
  const pending = total - completed;
  const paid = data.filter((d) => d.Payment === "مدفوع").length;

  return (
    <div className={`dashboard ${darkMode ? "dark" : ""}`}>
      {/* Header */}
      <header className="dashboard-header">
        <h1>
          <ClipboardList size={26} /> لوحة تحكم الطلبات
        </h1>
        <button
          className="mode-toggle"
          onClick={() => setDarkMode(!darkMode)}
          title="تبديل الوضع"
        >
          {darkMode ? <Sun size={22} /> : <Moon size={22} />}
        </button>
      </header>

      {/* الإحصائيات */}
      <div className="stats-grid">
        <div className="stat-card total">
          <ClipboardList className="icon" />
          <div>
            <h3>إجمالي الطلبات</h3>
            <p>{total}</p>
          </div>
        </div>
        <div className="stat-card completed">
          <CheckCircle className="icon" />
          <div>
            <h3>منجزة</h3>
            <p>{completed}</p>
          </div>
        </div>
        <div className="stat-card pending">
          <Clock className="icon" />
          <div>
            <h3>قيد الإنجاز</h3>
            <p>{pending}</p>
          </div>
        </div>
        <div className="stat-card paid">
          <DollarSign className="icon" />
          <div>
            <h3>مدفوعة</h3>
            <p>{paid}</p>
          </div>
        </div>
      </div>

      {/* الجدول */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>الاسم</th>
              <th>الهاتف</th>
              <th>العنوان</th>
              <th>التخصص</th>
              <th>المستوى</th>
              <th>Fiche TD</th>
              <th>الصيغة</th>
              <th><CalendarDays size={14}/> تاريخ الطلب</th>
              <th><CalendarDays size={14}/> تاريخ التسليم</th>
              <th>الحالة</th>
              <th>الدفع</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{row.Name}</td>
                <td>{row.Phone}</td>
                <td>{row.Title}</td>
                <td>{row.Specialty}</td>
                <td>{row.Level}</td>

                <td>
                  <span
                    className={`fiche-badge ${
                      row.FicheTD ==="Yes" || row.FicheTD?.toLowerCase().includes("requested")
                        ? "requested"
                        : "not-requested"
                    }`}
                  >
                    {row.FicheTD ==="Yes" || row.FicheTD?.toLowerCase().includes("requested")
                      ? "مطلوب"
                      : "غير مطلوب"}
                  </span>
                </td>

                <td>{row.Format || "-"}</td>
                <td>{row.Timestamp?.split("T")[0] || "-"}</td>
                <td>{row.DeliveryDate || "-"}</td>

                <td>
                  <span
                    className={`status-badge ${
                      row.Status === "تم الإنجاز"
                        ? "done"
                        : row.Status === "قيد التنفيذ"
                        ? "progress"
                        : "pending"
                    }`}
                  >
                    {row.Status || "غير محدد"}
                  </span>
                </td>
                <td>
                  <span
                    className={`payment-badge ${
                      row.Payment === "مدفوع" ? "paid" : "unpaid"
                    }`}
                  >
                    {row.Payment || "غير مدفوع"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
