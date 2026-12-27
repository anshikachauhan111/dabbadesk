
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Utensils,
  ClipboardList,
  Wallet,
  Settings,
  Bell,
  Search,
  Plus,
  Menu,
  X,
  CheckCircle,
  Clock,
  IndianRupee,
  TrendingUp,
  CalendarDays,
  ChefHat,
  ChevronRight,
} from "lucide-react";

import "./index.css";

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: "Priya Sharma",
      phone: "9876543210",
      address: "Dehradun",
    },
    {
      id: 2,
      name: "Rahul Verma",
      phone: "9876543211",
      address: "Rajpur Road",
    },
  ]);

  const [showCustomerForm, setShowCustomerForm] = useState(false);

  const [newCustomer, setNewCustomer] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const addCustomer = (e) => {
    e.preventDefault();

    setCustomers((previous) => [
      ...previous,
      { ...newCustomer, id: Date.now() },
    ]);

    setNewCustomer({ name: "", phone: "", address: "" });
    setShowCustomerForm(false);
  };
  const navigation = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Customers", icon: Users },
    { name: "Meal Requests", icon: ClipboardList },
    { name: "Meal Plans", icon: Utensils },
    { name: "Billing", icon: Wallet },
  ];

  const requests = [
    {
      name: "Priya Sharma",
      meal: "Dinner",
      date: "28 Dec 2026",
      message: "Kal dinner mat bhejna",
      status: "Pending",
    },
    {
      name: "Rahul Verma",
      meal: "Lunch",
      date: "28 Dec 2026",
      message: "I will skip lunch tomorrow",
      status: "Pending",
    },
    {
      name: "Sneha Gupta",
      meal: "Dinner",
      date: "29 Dec 2026",
      message: "Please skip dinner",
      status: "Approved",
    },
  ];

  const [requestList, setRequestList] = useState(requests);

  const updateRequest = (index, newStatus) => {
    setRequestList((previous) =>
      previous.map((request, i) =>
        i === index ? { ...request, status: newStatus } : request
      )
    );
  };

  const stats = [
    {
      title: "Total Customers",
      value: "48",
      change: "+8% this month",
      icon: Users,
    },
    {
      title: "Today's Meals",
      value: "86",
      change: "Lunch + Dinner",
      icon: Utensils,
    },
    {
      title: "Pending Requests",
      value: requestList.filter((r) => r.status === "Pending").length,
      change: "Needs attention",
      icon: Clock,
    },
    {
      title: "Monthly Revenue",
      value: "₹32,400",
      change: "+12% this month",
      icon: IndianRupee,
    },
  ];

  return (
    <div className="app-container">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <ChefHat size={25} />
          </div>
          <div>
            <h2>DabbaDesk</h2>
            <p>Smart Tiffin Management</p>
          </div>
          <button
            className="close-menu"
            onClick={() => setMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">MENU</div>

        <nav>
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${activePage === item.name ? "active" : ""
                  }`}
                onClick={() => {
                  setActivePage(item.name);
                  setMenuOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
                <ChevronRight size={16} className="nav-arrow" />
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item">
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <div className="owner-card">
            <div className="owner-avatar">A</div>
            <div>
              <h4>Admin Owner</h4>
              <p>Service Manager</p>
            </div>
          </div>
        </div>
      </aside>

      {menuOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <main className="main-content">
        <header className="topbar">
          <div className="page-heading">
            <button
              className="menu-button"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={22} />
            </button>

            <div>
              <h1>{activePage}</h1>
              <p>Welcome back! Here's what's happening today.</p>
            </div>
          </div>

          <div className="topbar-actions">
            <button className="icon-button">
              <Search size={19} />
            </button>
            <button className="icon-button notification">
              <Bell size={19} />
              <span />
            </button>
            <div className="top-avatar">A</div>
          </div>
        </header>

        {activePage === "Overview" && (
          <>
            <section className="welcome-banner">
              <div>
                <span className="welcome-tag">SUNDAY, 27 DECEMBER 2026</span>
                <h2>Your kitchen, under control.</h2>
                <p>
                  Manage customers, meals and payments from one simple
                  dashboard.
                </p>
              </div>
              <div className="banner-icon">
                <ChefHat size={85} strokeWidth={1.2} />
              </div>
            </section>

            <section className="stats-grid">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div className="stat-card" key={stat.title}>
                    <div className="stat-top">
                      <span>{stat.title}</span>
                      <div className="stat-icon">
                        <Icon size={20} />
                      </div>
                    </div>
                    <h2>{stat.value}</h2>
                    <p>
                      <TrendingUp size={14} />
                      {stat.change}
                    </p>
                  </div>
                );
              })}
            </section>

            <section className="dashboard-grid">
              <div className="panel requests-panel">
                <div className="panel-header">
                  <div>
                    <h3>Recent Meal Requests</h3>
                    <p>Review customer meal skip requests</p>
                  </div>
                  <button
                    className="text-button"
                    onClick={() => setActivePage("Meal Requests")}
                  >
                    View all <ChevronRight size={16} />
                  </button>
                </div>

                <div className="request-list">
                  {requestList.slice(0, 3).map((request, index) => (
                    <div className="request-item" key={index}>
                      <div className="customer-avatar">
                        {request.name.charAt(0)}
                      </div>

                      <div className="request-details">
                        <h4>{request.name}</h4>
                        <p>
                          {request.meal} · {request.date}
                        </p>
                        <span className="request-message">
                          "{request.message}"
                        </span>
                      </div>

                      <div className="request-actions">
                        <span
                          className={`status ${request.status.toLowerCase()
                            }`}
                        >
                          {request.status}
                        </span>

                        {request.status === "Pending" && (
                          <div className="action-buttons">
                            <button
                              className="approve-button"
                              onClick={() =>
                                updateRequest(index, "Approved")
                              }
                            >
                              <CheckCircle size={15} /> Approve
                            </button>
                            <button
                              className="reject-button"
                              onClick={() =>
                                updateRequest(index, "Rejected")
                              }
                            >
                              Reject
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="panel meal-panel">
                <div className="panel-header">
                  <div>
                    <h3>Today's Meal Summary</h3>
                    <p>Sunday, 27 December</p>
                  </div>
                  <CalendarDays size={20} />
                </div>

                <div className="meal-summary">
                  <div className="meal-summary-item">
                    <div className="meal-icon lunch-icon">☀️</div>
                    <div>
                      <h4>Lunch</h4>
                      <p>Customers scheduled</p>
                    </div>
                    <strong>46</strong>
                  </div>

                  <div className="meal-summary-item">
                    <div className="meal-icon dinner-icon">🌙</div>
                    <div>
                      <h4>Dinner</h4>
                      <p>Customers scheduled</p>
                    </div>
                    <strong>40</strong>
                  </div>
                </div>

                <div className="meal-total">
                  <span>Total meals to prepare</span>
                  <strong>86 meals</strong>
                </div>

                <button
                  className="full-button"
                  onClick={() => setActivePage("Meal Requests")}
                >
                  Manage meal requests <ChevronRight size={17} />
                </button>
              </div>
            </section>
          </>
        )}

        {activePage === "Meal Requests" && (
          <section className="panel page-panel">
            <div className="panel-header">
              <div>
                <h3>Meal Skip Requests</h3>
                <p>Review and manage customer requests.</p>
              </div>
            </div>

            {requestList.map((request, index) => (
              <div className="request-item" key={index}>
                <div className="customer-avatar">
                  {request.name.charAt(0)}
                </div>
                <div className="request-details">
                  <h4>{request.name}</h4>
                  <p>{request.meal} · {request.date}</p>
                  <span className="request-message">
                    "{request.message}"
                  </span>
                </div>
                <div className="request-actions">
                  <span className={`status ${request.status.toLowerCase()}`}>
                    {request.status}
                  </span>
                  {request.status === "Pending" && (
                    <div className="action-buttons">
                      <button
                        className="approve-button"
                        onClick={() => updateRequest(index, "Approved")}
                      >
                        Approve
                      </button>
                      <button
                        className="reject-button"
                        onClick={() => updateRequest(index, "Rejected")}
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </section>
        )}

        {activePage === "Customers" && (
          <section className="panel page-panel">
            <div className="panel-header">
              <div>
                <h3>Customers</h3>
                <p>Your tiffin service customer list will appear here.</p>
              </div>
              <button className="primary-button">
                <Plus size={17} /> Add Customer
              </button>
            </div>
            <p className="empty-message">
              Customer management is coming in the next development step.
            </p>
          </section>
        )}

        {activePage === "Meal Plans" && (
          <section className="panel page-panel">
            <div className="panel-header">
              <div>
                <h3>Meal Plans</h3>
                <p>Manage your lunch and dinner subscription plans.</p>
              </div>
            </div>
            <p className="empty-message">
              Meal plan management will be added next.
            </p>
          </section>
        )}

        {activePage === "Billing" && (
          <section className="panel page-panel">
            <div className="panel-header">
              <div>
                <h3>Billing & Payments</h3>
                <p>Track customer bills and payment status.</p>
              </div>
            </div>
            <p className="empty-message">
              Monthly billing will be developed in the next step.
            </p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
