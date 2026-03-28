import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./adminhome.css";
import API_BASE_URL from "../config";



import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const COLORS = ["#fff44fff", "#f97316", "#ef4444", "#10b981", "#06b6d4", "#a78bfa","#d15cf8ff","#df2ca9ff"];

export default function AdminHome() {
  const navigate = useNavigate();

  // Data states
  const [ngos, setNgos] = useState([]);
  const [donors, setDonors] = useState([]);
  const [donations, setDonations] = useState([]);



  // UI states
  const [activeTab, setActiveTab] = useState("dashboard");
  const [loading, setLoading] = useState(false);

  // Search & Filters
  const [query, setQuery] = useState("");
  const [filterCity, setFilterCity] = useState("");
  const [filterState, setFilterState] = useState("");
  const [perPage, setPerPage] = useState(10);
  const [page, setPage] = useState(1);

  // Donor search & filter
  const [donorQuery, setDonorQuery] = useState("");
  const [donorFilterCity, setDonorFilterCity] = useState("");
  // Donor pagination
  const [donorPage, setDonorPage] = useState(1);
  const donorPerPage = 10;


  // Add to admin profile states
  const [adminEmail, setAdminEmail] = useState(() => {
    return localStorage.getItem("adminEmail") || "";
  });
  const [adminPhone, setAdminPhone] = useState(() => {
    return localStorage.getItem("adminPhone") || "";
  }); //extra code

  // Modals + editing
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingNgo, setEditingNgo] = useState(null);

  //code

  // Admin profile
  const [showProfile, setShowProfile] = useState(false);
  // Load admin name from login data first
  const [adminName, setAdminName] = useState(() => {
    return (
      localStorage.getItem("adminName") ||
      localStorage.getItem("userName") ||
      "Admin"
    );
  });


  // Add this state near your other states
const [sidebarOpen, setSidebarOpen] = useState(false);

// Add this toggle function
const toggleSidebar = () => {
  setSidebarOpen(!sidebarOpen);
};


  // notification message
  const [message, setMessage] = useState(null);

  // Add these after your existing states


  // Load initial data
  useEffect(() => {
    loadAll();
  }, []);




  async function loadAll() {
    setLoading(true);
    try {
      const [ngoRes, donorRes, donationRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/ngo/all`),
        axios.get(`${API_BASE_URL}/donor/all`),
        axios.get(`${API_BASE_URL}/donation/all`).catch((e) => {
          // If donations endpoint doesn't exist or named differently, handle gracefully
          console.warn("donation/all error", e?.message);
          return { data: [] };
        }),
      ]);

      setNgos(ngoRes.data || []);
      setDonors(donorRes.data || []);
      setDonations(donationRes.data || []);
    } catch (err) {
      console.error("Failed loading admin data:", err);
      setMessage({ type: "error", text: "Failed to load data from server." });
    } finally {
      setLoading(false);
    }
  }

  // step 2



  // Derived lists (search + filter)
  const filteredNgos = useMemo(() => {
    let list = ngos || [];
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (n) =>
          (n.ngoName || "").toLowerCase().includes(q) ||
          (n.email || "").toLowerCase().includes(q) ||
          (n.city || "").toLowerCase().includes(q)
      );
    }
    if (filterCity) list = list.filter((n) => (n.city || "").toLowerCase() === filterCity.toLowerCase());
    if (filterState) list = list.filter((n) => (n.state || "").toLowerCase() === filterState.toLowerCase());
    return list;
  }, [ngos, query, filterCity, filterState]);

  // Filtered donors
  const filteredDonors = useMemo(() => {
    let list = donors.filter(d => d.role !== "ADMIN") || [];
    const q = donorQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (d) =>
          (d.name || "").toLowerCase().includes(q) ||
          (d.email || "").toLowerCase().includes(q) ||
          (d.city || "").toLowerCase().includes(q)
      );
    }
    if (donorFilterCity) {
      list = list.filter((d) => (d.city || "").toLowerCase() === donorFilterCity.toLowerCase());
    }
    return list;
  }, [donors, donorQuery, donorFilterCity]);
  
  
  const totalDonorPages = Math.max(
  1,
  Math.ceil(filteredDonors.length / donorPerPage)
);

const pageDonors = useMemo(() => {
  const start = (donorPage - 1) * donorPerPage;
  return filteredDonors.slice(start, start + donorPerPage);
}, [filteredDonors, donorPage]);
//extra code

useEffect(() => {
  setDonorPage(1);
}, [donorQuery, donorFilterCity]);


  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredNgos.length / perPage));
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [totalPages]);

  const pageNgos = useMemo(() => {
    const start = (page - 1) * perPage;
    return filteredNgos.slice(start, start + perPage);
  }, [filteredNgos, page, perPage]);

  // DONATIONS pagination
  const [donPage, setDonPage] = useState(1);
  const donPerPage = 10;


  // Chart data - donations by NGO (bar chart)
  // CHART: Donations by Donor (Bar Chart)
  const donationsByDonor = useMemo(() => {
    const map = {};

    for (const d of donations || []) {
      const donorName = d?.donor?.name || "Unknown Donor";
      map[donorName] = (map[donorName] || 0) + 1;
    }

    const arr = Object.entries(map).map(([name, count]) => ({
      name,
      count,
    }));

    arr.sort((a, b) => b.count - a.count);

    return arr.slice(0, 8);
  }, [donations]);

  //step 3

  // PIE CHART: Donors by City
  const donorsByCity = useMemo(() => {
    const map = {};

    for (const d of donors || []) {
      const city = d.city || "Unknown City";
      map[city] = (map[city] || 0) + 1;
    }

    return Object.entries(map).map(([city, count]) => ({
      name: city,
      value: count,
    }));
  }, [donors]);

  const totalMoneyDonated = useMemo(() => {
    return donations
      .filter(d => d.donationType === 'MONEY')
      .reduce((sum, d) => sum + Number(d.amount || 0), 0);
  }, [donations]);


  // ---------- CRUD actions ----------
  async function handleAddNgo(payload) {
    try {
      await axios.post(`${API_BASE_URL}/ngo/add`, payload);
      setMessage({ type: "success", text: "NGO added successfully." });

      // AUTO CLOSE AFTER 3 SECONDS
      setTimeout(() => {
        setMessage(null);
      }, 3000);

      setShowAddModal(false);
      loadAll();

    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Failed to add NGO." });

      // AUTO CLOSE ERROR MESSAGE ALSO
      setTimeout(() => {
        setMessage(null);
      }, 3000);
    }
  }


  function openEdit(ngo) {
    setEditingNgo(ngo);
    setShowEditModal(true);
  }

  async function handleUpdateNgo(id, payload) {
    try {
      await axios.put(`${API_BASE_URL}/ngo/update/${id}`, payload);
      setMessage({ type: "success", text: "NGO updated." });

      // AUTO CLOSE AFTER 3 SECONDS
      setTimeout(() => {
        setMessage(null);
      }, 3000);

      setShowEditModal(false);
      setEditingNgo(null);
      loadAll();
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Failed to update NGO." });

      // AUTO CLOSE ERROR MESSAGE ALSO
      setTimeout(() => {
        setMessage(null);
      }, 3000);
    }
  }

  //step 4


  async function handleDeleteNgo(id) {
    const ok = window.confirm("Are you sure you want to delete this NGO? This cannot be undone.");
    if (!ok) return;

    try {
      await axios.delete(`${API_BASE_URL}/ngo/${id}`);
      setMessage({ type: "success", text: "NGO deleted." });

      // Auto-close after 3 seconds
      setTimeout(() => {
        setMessage(null);
      }, 3000);

      loadAll();

    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Failed to delete NGO." });

      // Auto-close after 3 seconds
      setTimeout(() => {
        setMessage(null);
      }, 3000);
    }
  }


  // Admin profile actions
  function saveAdminName() {
    localStorage.setItem("adminName", adminName || "Admin");
    localStorage.setItem("adminEmail", adminEmail || "");
    localStorage.setItem("adminPhone", adminPhone || "");
    localStorage.setItem("userName", adminName || "Admin");
    setShowProfile(false);
    setMessage({ type: "success", text: "Profile updated." });
    setTimeout(() => {
      setMessage(null);
    }, 3000);
  } //extra


  function handleLogout() {
    // clear session items as needed
    localStorage.removeItem("token");
    // optionally remove adminName? keep it
    navigate("/login");
  }

  // Utility: unique cities & states for filters
  const uniqueCities = useMemo(() => {
    const cities = new Set();
    ngos.forEach((n) => n.city && cities.add(n.city));
    return Array.from(cities).sort();
  }, [ngos]);

  const uniqueStates = useMemo(() => {
    const states = new Set();
    ngos.forEach((n) => n.state && states.add(n.state));
    return Array.from(states).sort();
  }, [ngos]);

  const uniqueDonorCities = useMemo(() => {
    const cities = new Set();
    donors.forEach((d) => d.city && cities.add(d.city));
    return Array.from(cities).sort();
  }, [donors]);



  // PAGINATION → donations
  const totalDonationPages = Math.max(1, Math.ceil(donations.length / donPerPage));

  const pageDonations = useMemo(() => {
    const start = (donPage - 1) * donPerPage;
    const sortedDonations = [...donations].sort((a, b) => {
      const dateA = a.donatedDate ? new Date(a.donatedDate) : new Date(0);
      const dateB = b.donatedDate ? new Date(b.donatedDate) : new Date(0);
      return dateB - dateA;
    });
    return sortedDonations.slice(start, start + donPerPage);
  }, [donations, donPage]); //extra


  return (
    <div className="admin-root">
      {/* Sidebar */}
      <aside className={`admin-sidebar${sidebarOpen ? " mobile-open" : ""}`}>
        <div className="sidebar-brand">
          <h2>NGO Admin</h2>
        </div>

        <nav className="sidebar-nav">
          <button className={activeTab === "dashboard" ? "active" : ""} onClick={() => { setActiveTab("dashboard"); setSidebarOpen(false); }}>
            Dashboard
          </button>

          <button className={activeTab === "ngos" ? "active" : ""} onClick={() => { setActiveTab("ngos"); setSidebarOpen(false); }}>
            NGOs
          </button>

          <button className={activeTab === "donors" ? "active" : ""} onClick={() => { setActiveTab("donors"); setSidebarOpen(false); }}>
            Donors
          </button>

          <button className={activeTab === "donations" ? "active" : ""} onClick={() => { setActiveTab("donations"); setSidebarOpen(false); }}>
            Donations
          </button>

          <button
            onClick={() => { navigate('/ngo/select'); setSidebarOpen(false); }}
            className="ngo-management-btn"
          >
            NGO Management
          </button>




          <div className="sidebar-divider" />

          <button onClick={() => setShowProfile(true)}>Profile</button>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </nav>

        <div className="sidebar-foot">
          <small>Signed in as</small>
          <div className="admin-name">{adminName}</div>
        </div>
      </aside>

      {/* Mobile overlay — closes sidebar when tapping outside */}
      {sidebarOpen && (
        <div className="mobile-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main area */}
      <div className="admin-main">
        {/* Top nav */}
        <header className="admin-top">
          <div className="top-left">
            {/* Hamburger — only visible on mobile */}
            <button className="hamburger-btn" onClick={toggleSidebar} aria-label="Open menu">
              <span /><span /><span />
            </button>
            <h3>{activeTab === "dashboard" ? "Dashboard" : activeTab.toUpperCase()}</h3>
          </div>

          <div className="top-right">
            <input
              className="search-input"
              placeholder="Search NGOs..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
                setActiveTab("ngos");
              }}
            />
            <button className="btn-primary" onClick={() => { setShowAddModal(true); setActiveTab("ngos"); }}>
              + Add NGO
            </button>
          </div>
        </header>

        {/* message */}
        {message && (
          <div className={`message ${message.type === "error" ? "msg-error" : "msg-success"}`}>
            {message.text}
            <button className="msg-close" onClick={() => setMessage(null)}>×</button>
          </div>
        )}

        <main className="admin-content">
          {/* DASHBOARD */}
          {activeTab === "dashboard" && (
            <section className="dashboard-grid">
              <div className="cards">
                <div className="card">
                  <div className="card-title">Total NGOs</div>
                  <div className="card-value">{ngos.length}</div>
                </div>
                <div className="card">
                  <div className="card-title">Total Donors</div>
                  <div className="card-value">
                    {donors.filter(d => d.role !== "ADMIN").length}
                  </div>

                </div>
                <div className="card">
                  <div className="card-title">Total Donations</div>
                  <div className="card-value">{donations.length}</div>
                </div>
                <div className="card card-money">
                  <div className="card-title">💰 Total Money Donated</div>
                  <div className="card-value">₹{totalMoneyDonated.toLocaleString('en-IN')}</div>
                </div>
              </div>

              <div className="charts-row">
                <div className="chart-card">
                  <h4>Donations by Donor (Top)</h4>

                  {donationsByDonor.length === 0 ? (
                    <div className="empty">No donation data to show.</div>
                  ) : (
                    <ResponsiveContainer width="100%" height={260}>
                      <BarChart data={donationsByDonor}>
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="count">
                          {donationsByDonor.map((entry, index) => (
                            <Cell key={index} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Bar>

                      </BarChart>
                    </ResponsiveContainer>
                  )}

                </div>

                <div className="chart-card">
                  <h4>Donors by City</h4>

                  {donorsByCity.length === 0 ? (
                    <div className="empty">No donor data</div>
                  ) : (
                    <ResponsiveContainer width="100%" height={260}>
                      <PieChart>
                        <Pie
                          data={donorsByCity}
                          dataKey="value"
                          nameKey="name"
                          label
                        >
                          {donorsByCity.map((entry, index) => (
                            <Cell key={index} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>

                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  )}

                </div>
              </div>
            </section>
          )}

          {/* NGOS TABLE + SEARCH + FILTER */}
          {activeTab === "ngos" && (
            <section className="table-section">
              <div className="table-toolbar">
                <div className="filters">
                  <select value={filterCity} onChange={(e) => { setFilterCity(e.target.value); setPage(1); }}>
                    <option value="">All Cities</option>
                    {uniqueCities.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>

                  <select value={filterState} onChange={(e) => { setFilterState(e.target.value); setPage(1); }}>
                    <option value="">All States</option>
                    {uniqueStates.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>

                  <select value={perPage} onChange={(e) => { setPerPage(Number(e.target.value)); setPage(1); }}>
                    <option value={5}>5 / page</option>
                    <option value={10}>10 / page</option>
                    <option value={20}>20 / page</option>
                    <option value={50}>50 / page</option>
                  </select>

                </div>

                <div className="table-actions">
                  <button onClick={() => { setQuery(""); setFilterCity(""); setFilterState(""); setPerPage(10); setPage(1); }}>
                    Reset Filters
                  </button>
                </div>
              </div>

              <div className="table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>NGO Name</th>
                      <th>Email</th>
                      <th>City</th>
                      <th>State</th>
                      <th>Foundation</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {pageNgos.map((n) => (
                      <tr key={n.id}>
                        <td>{n.id}</td>
                        <td>{n.ngoName}</td>
                        <td>{n.email}</td>
                        <td>{n.city}</td>
                        <td>{n.state}</td>
                        <td>{n.foundationYear || "-"}</td>
                        <td>
                          <button className="btn-sm" onClick={() => openEdit(n)}>Edit</button>
                          <button className="btn-sm btn-danger" onClick={() => handleDeleteNgo(n.id)}>Delete</button>
                        </td>
                      </tr>
                    ))}

                    {pageNgos.length === 0 && (
                      <tr><td colSpan={7} style={{ textAlign: "center", padding: "20px" }}>No NGOs found.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* pagination */}
              <div className="pagination">
                <div>Showing {(filteredNgos.length === 0) ? 0 : ((page - 1) * perPage + 1)} - {Math.min(page * perPage, filteredNgos.length)} of {filteredNgos.length}</div>

                <div className="pages">
                  <button onClick={() => setPage(1)} disabled={page === 1}>« First</button>
                  <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>‹ Prev</button>
                  <span className="page-number">Page {page} / {totalPages}</span>
                  <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next ›</button>
                  <button onClick={() => setPage(totalPages)} disabled={page === totalPages}>Last »</button>
                </div>
              </div>
            </section>
          )}

          {/* DONORS TABLE */}
          {activeTab === "donors" && (
            <section className="table-section">
              <h3>All Donors</h3>

              <div className="table-toolbar">
                <div className="filters">
                  <input
                    className="search-input"
                    placeholder="Search donors by name, email or city..."
                    value={donorQuery}
                    onChange={(e) => setDonorQuery(e.target.value)}
                  />
                  <select
                    value={donorFilterCity}
                    onChange={(e) => setDonorFilterCity(e.target.value)}
                  >
                    <option value="">All Cities</option>
                    {uniqueDonorCities.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="table-actions">
                  <button onClick={() => { setDonorQuery(""); setDonorFilterCity(""); }}>
                    Reset Filters
                  </button>
                </div>
              </div>

              <div className="table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      {/* <th>ID</th> */}
                      <th>Name</th><th>Email</th><th>Phone</th><th>City</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pageDonors.map((d) => (
                      <tr key={d.id}>
                        {/* <td>{d.id}</td> */}
                        <td>{d.name}</td>
                        <td>{d.email}</td>
                        <td>{d.phone}</td>
                        <td>{d.city}</td>
                      </tr>
                    ))}
                    {filteredDonors.length === 0 && <tr><td colSpan={5} style={{ textAlign: "center" }}>No donors found.</td></tr>}
                  </tbody>
                </table>
              </div>



              

              {/* DONOR PAGINATION */}
<div className="pagination">
  <div>
    Showing {(filteredDonors.length === 0) ? 0 : ((donorPage - 1) * donorPerPage + 1)}
    -
    {Math.min(donorPage * donorPerPage, filteredDonors.length)}
    of {filteredDonors.length}
  </div>

  <div className="pages">
    <button onClick={() => setDonorPage(1)} disabled={donorPage === 1}>
      « First
    </button>

    <button
      onClick={() => setDonorPage(p => Math.max(1, p - 1))}
      disabled={donorPage === 1}
    >
      ‹ Prev
    </button>

    <span className="page-number">
      Page {donorPage} / {totalDonorPages}
    </span>

    <button
      onClick={() => setDonorPage(p => Math.min(totalDonorPages, p + 1))}
      disabled={donorPage === totalDonorPages}
    >
      Next ›
    </button>

    <button
      onClick={() => setDonorPage(totalDonorPages)}
      disabled={donorPage === totalDonorPages}
    >
      Last »
    </button>
  </div>
</div>


            </section>
          )}

          {/* DONATIONS TABLE */}
          {activeTab === "donations" && (
            <section className="table-section">
              <h3>All Donations</h3>
              <div className="table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Type</th><th>Item</th><th>Quantity/Amount</th><th>Donor</th><th>NGO</th><th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pageDonations.map((d) => {
                      const item =
                        d.foodName ||
                        d.itemName ||
                        d.clothesType ||
                        (d.donationType === "MONEY" ? "Amount" : "-");

                      const qtyOrAmount = d.quantity || d.amount || "-";

                      return (
                        <tr key={d.id}>

                          <td>{d.donationType}</td>
                          <td>{item}</td>
                          <td>{qtyOrAmount}</td>
                          <td>{d.donor?.name || "-"}</td>
                          <td>{d.ngo?.ngoName || "-"}</td>
                          <td>
                            {d.donatedDate
                              ? new Date(d.donatedDate).toLocaleString()
                              : "-"}
                          </td>
                        </tr>
                      );
                    })}


                    {donations.length === 0 && (
                      <tr>
                        <td colSpan={6} style={{ textAlign: "center" }}>
                          No donations yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* DONATION PAGINATION */}
              <div className="pagination">
                <div>
                  Showing {(donations.length === 0) ? 0 : ((donPage - 1) * donPerPage + 1)}
                  -
                  {Math.min(donPage * donPerPage, donations.length)}
                  of {donations.length}
                </div>

                <div className="pages">
                  <button onClick={() => setDonPage(1)} disabled={donPage === 1}>
                    « First
                  </button>

                  <button
                    onClick={() => setDonPage((p) => Math.max(1, p - 1))}
                    disabled={donPage === 1}
                  >
                    ‹ Prev
                  </button>

                  <span className="page-number">
                    Page {donPage} / {totalDonationPages}
                  </span>

                  <button
                    onClick={() => setDonPage((p) => Math.min(totalDonationPages, p + 1))}
                    disabled={donPage === totalDonationPages}
                  >
                    Next ›
                  </button>

                  <button
                    onClick={() => setDonPage(totalDonationPages)}
                    disabled={donPage === totalDonationPages}
                  >
                    Last »
                  </button>
                </div>
              </div>


            </section>
          )}



          {/* NGO SELECTOR TAB */}




          {/* NGO DASHBOARD VIEW */}


        </main>
      </div>

      {/* ---------- MODALS ---------- */}

      {/* Add NGO Modal */}
      {showAddModal && (
        <Modal onClose={() => setShowAddModal(false)} title="Add New NGO">
          <AddNgoForm
            onCancel={() => setShowAddModal(false)}
            onSave={(payload) => handleAddNgo(payload)}
          />
        </Modal>
      )}

      {/* Edit NGO Modal */}
      {showEditModal && editingNgo && (
        <Modal onClose={() => { setShowEditModal(false); setEditingNgo(null); }} title="Edit NGO">
          <EditNgoForm
            ngo={editingNgo}
            onCancel={() => { setShowEditModal(false); setEditingNgo(null); }}
            onSave={(payload) => handleUpdateNgo(editingNgo.id, payload)}
          />
        </Modal>
      )}

      {/* Profile Modal */}
      {showProfile && (
        <Modal onClose={() => setShowProfile(false)} title="Admin Profile">
          <div className="profile-modal-body">

            {/* Avatar / info header */}
            <div className="profile-modal-avatar-row">
              <div className="profile-modal-avatar">
                {(adminName || "A").charAt(0).toUpperCase()}
              </div>
              <div className="profile-modal-meta">
                <div className="profile-modal-name">{adminName || "Admin"}</div>
                <div className="profile-modal-role">Administrator</div>
              </div>
            </div>

            {/* Fields */}
            <div className="profile-modal-fields">
              <div className="profile-modal-field">
                <label className="profile-modal-label">
                  <span className="profile-modal-label-icon">👤</span>
                  Admin Name
                </label>
                <input
                  className="profile-modal-input"
                  type="text"
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  placeholder="Enter your name"
                />
              </div>

              <div className="profile-modal-field">
                <label className="profile-modal-label">
                  <span className="profile-modal-label-icon">✉️</span>
                  Email Address
                </label>
                <input
                  className="profile-modal-input"
                  type="email"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="admin@example.com"
                />
              </div>

              <div className="profile-modal-field">
                <label className="profile-modal-label">
                  <span className="profile-modal-label-icon">📞</span>
                  Phone Number
                </label>
                <input
                  className="profile-modal-input"
                  type="tel"
                  value={adminPhone}
                  onChange={(e) => setAdminPhone(e.target.value)}
                  placeholder="+91 00000 00000"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="profile-modal-actions">
              <button className="profile-modal-cancel" onClick={() => setShowProfile(false)}>
                Cancel
              </button>
              <button className="profile-modal-save btn-primary" onClick={saveAdminName}>
                💾 Save Changes
              </button>
            </div>
          </div>
        </Modal>
      )}



      {/* Schedule Pickup Modal */}

    </div>
  );
}

/* ----------------- Small helper components ----------------- */

function Modal({ children, onClose, title }) {
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-header">
          <h4>{title}</h4>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

function AddNgoForm({ onCancel, onSave }) {
  const [form, setForm] = useState({
    ngoName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    foundationYear: "",
    description: "",
    imageUrl: "",
  });

  function setField(k, v) {
    setForm((p) => ({ ...p, [k]: v }));
  }

  function submit() {
    // minimal validation
    if (!form.ngoName || !form.email) {
      alert("Please provide NGO name and email.");
      return;
    }
    const payload = {
      ngoName: form.ngoName,
      email: form.email,
      phone: form.phone,
      address: form.address,
      city: form.city,
      state: form.state,
      foundationYear: form.foundationYear ? Number(form.foundationYear) : null,
      description: form.description,
      imageUrl: form.imageUrl,
    };
    onSave(payload);
  }

  return (
    <div className="form-grid">
      <label>
        NGO Name
        <input value={form.ngoName} onChange={(e) => setField("ngoName", e.target.value)} />
      </label>

      <label>
        Email
        <input value={form.email} onChange={(e) => setField("email", e.target.value)} />
      </label>

      <label>
        Phone
        <input value={form.phone} onChange={(e) => setField("phone", e.target.value)} />
      </label>

      <label>
        City
        <input value={form.city} onChange={(e) => setField("city", e.target.value)} />
      </label>

      <label>
        State
        <input value={form.state} onChange={(e) => setField("state", e.target.value)} />
      </label>

      <label>
        Foundation Year
        <input value={form.foundationYear} onChange={(e) => setField("foundationYear", e.target.value)} />
      </label>

      <label style={{ gridColumn: "1 / -1" }}>
        Address
        <input value={form.address} onChange={(e) => setField("address", e.target.value)} />
      </label>

      <label style={{ gridColumn: "1 / -1" }}>
        Description
        <textarea value={form.description} onChange={(e) => setField("description", e.target.value)} />
      </label>

      <label style={{ gridColumn: "1 / -1" }}>
        Image URL
        <input value={form.imageUrl} onChange={(e) => setField("imageUrl", e.target.value)} />
      </label>

      <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <button onClick={onCancel}>Cancel</button>
        <button className="btn-primary" onClick={submit}>Save</button>
      </div>
    </div>
  );
}

function EditNgoForm({ ngo, onSave, onCancel }) {
  const [form, setForm] = useState({
    ngoName: ngo.ngoName || "",
    email: ngo.email || "",
    phone: ngo.phone || "",
    address: ngo.address || "",
    city: ngo.city || "",
    state: ngo.state || "",
    foundationYear: ngo.foundationYear || ngo.foundationYear || "",
    description: ngo.description || "",
    imageUrl: ngo.imageUrl || "",
  });

  function setField(k, v) {
    setForm((p) => ({ ...p, [k]: v }));
  }

  function submit() {
    if (!form.ngoName || !form.email) {
      alert("Please provide NGO name and email.");
      return;
    }
    const payload = {
      ngoName: form.ngoName,
      email: form.email,
      phone: form.phone,
      address: form.address,
      city: form.city,
      state: form.state,
      foundationYear: form.foundationYear ? Number(form.foundationYear) : null,
      description: form.description,
      imageUrl: form.imageUrl,
    };
    onSave(payload);
  }

  return (
    <div className="form-grid">
      <label>
        NGO Name
        <input value={form.ngoName} onChange={(e) => setField("ngoName", e.target.value)} />
      </label>

      <label>
        Email
        <input value={form.email} onChange={(e) => setField("email", e.target.value)} />
      </label>

      <label>
        Phone
        <input value={form.phone} onChange={(e) => setField("phone", e.target.value)} />
      </label>

      <label>
        City
        <input value={form.city} onChange={(e) => setField("city", e.target.value)} />
      </label>

      <label>
        State
        <input value={form.state} onChange={(e) => setField("state", e.target.value)} />
      </label>

      <label>
        Foundation Year
        <input value={form.foundationYear} onChange={(e) => setField("foundationYear", e.target.value)} />
      </label>

      <label style={{ gridColumn: "1 / -1" }}>
        Address
        <input value={form.address} onChange={(e) => setField("address", e.target.value)} />
      </label>

      <label style={{ gridColumn: "1 / -1" }}>
        Description
        <textarea value={form.description} onChange={(e) => setField("description", e.target.value)} />
      </label>

      <label style={{ gridColumn: "1 / -1" }}>
        Image URL
        <input value={form.imageUrl} onChange={(e) => setField("imageUrl", e.target.value)} />
      </label>

      <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <button onClick={onCancel}>Cancel</button>
        <button className="btn-primary" onClick={submit}>Save</button>
      </div>
    </div>
  );
}