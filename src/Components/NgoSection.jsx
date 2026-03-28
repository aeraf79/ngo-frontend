import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ngosec.css";
import API_BASE_URL from "../config";

export default function NgoSection() {
    const [ngoList, setNgoList] = useState([]);
    const [search, setSearch] = useState("");
    const [city, setCity] = useState("");
    const [state, setState] = useState("");
    const [selectedNgo, setSelectedNgo] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetch(`${API_BASE_URL}/ngo/all`)
            .then((res) => res.json())
            .then((data) => setNgoList(data))
            .catch((err) => console.error("Error fetching NGOs:", err));
    }, []);

    const uniqueCities = [...new Set(ngoList.map((n) => n.city))];
    const uniqueStates = [...new Set(ngoList.map((n) => n.state))];

    const filtered = ngoList.filter((ngo) => {
        return (
            (!search || ngo.ngoName.toLowerCase().includes(search.toLowerCase())) &&
            (!city || ngo.city === city) &&
            (!state || ngo.state === state)
        );
    });

    return (
        <div className="ngo-wrapper">
            <section className="ngo-section">
                <header className="ngo-header">
                    <div className="header-content">
                        <h2 className="ngo-title">Discover NGOs Making a Difference</h2>
                        <p className="ngo-subtitle">Connect with trusted organizations and make your contribution count</p>
                    </div>
                </header>

                <div className="ngo-filters">
                    <div className="filter-group">
                        <svg viewBox="0 0 24 24" className="filter-icon">
                            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                        </svg>
                        <input
                            type="text"
                            placeholder="Search NGO by name..."
                            className="filter-input"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="filter-group">
                        <svg viewBox="0 0 24 24" className="filter-icon">
                            <path d="M15 11V5l-3-3-3 3v2H3v14h18V11h-6zm-8 8H5v-2h2v2zm0-4H5v-2h2v2zm0-4H5V9h2v2zm6 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V9h2v2zm0-4h-2V5h2v2zm6 12h-2v-2h2v2zm0-4h-2v-2h2v2z"/>
                        </svg>
                        <select className="filter-select" value={city} onChange={(e) => setCity(e.target.value)}>
                            <option value="">All Cities</option>
                            {uniqueCities.map((c) => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>
                    </div>

                    <div className="filter-group">
                        <svg viewBox="0 0 24 24" className="filter-icon">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                        <select className="filter-select" value={state} onChange={(e) => setState(e.target.value)}>
                            <option value="">All States</option>
                            {uniqueStates.map((s) => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                    </div>

                    <button 
                        className="reset-btn" 
                        onClick={() => { setSearch(""); setCity(""); setState(""); }}
                    >
                        <svg viewBox="0 0 24 24" className="reset-icon">
                            <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>
                        </svg>
                        Reset Filters
                    </button>
                </div>

                <div className="ngo-stats">
                    <div className="stat-card">
                        <div className="stat-number">{filtered.length}</div>
                        <div className="stat-label">NGOs Found</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-number">{uniqueCities.length}</div>
                        <div className="stat-label">Cities</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-number">{uniqueStates.length}</div>
                        <div className="stat-label">States</div>
                    </div>
                </div>

                <div className="ngo-grid">
                    {filtered.length === 0 ? (
                        <div className="no-results">
                            <svg viewBox="0 0 24 24" className="no-results-icon">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                            </svg>
                            <h3>No NGOs Found</h3>
                            <p>Try adjusting your filters to find more results</p>
                        </div>
                    ) : (
                        filtered.map((ngo) => (
                            <div key={ngo.id} className="ngo-card" onClick={() => setSelectedNgo(ngo)}>
                                <div className="card-image-wrapper">
                                    <img
                                        src={ngo.imageUrl || "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&h=600&fit=crop"}
                                        className="card-image"
                                        alt={ngo.ngoName}
                                    />
                                    <div className="card-overlay">
                                        <button className="view-btn">View Details</button>
                                    </div>
                                </div>

                                <div className="card-content">
                                    <h3 className="card-title">{ngo.ngoName}</h3>
                                    
                                    <div className="card-info">
                                        <div className="info-item">
                                            <svg viewBox="0 0 24 24" className="info-icon">
                                                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                                            </svg>
                                            <span>{ngo.city}, {ngo.state}</span>
                                        </div>
                                        
                                        <div className="info-item">
                                            <svg viewBox="0 0 24 24" className="info-icon">
                                                <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/>
                                            </svg>
                                            <span>Since {ngo.foundationYear}</span>
                                        </div>
                                    </div>

                                    <p className="card-description">
                                        {ngo.description?.slice(0, 120) || "Committed to making a positive impact in the community through dedicated service and support."}
                                        {ngo.description?.length > 120 && "..."}
                                    </p>

                                    <div className="card-footer">
                                        <span className="learn-more">Learn more →</span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {selectedNgo && (
                    <div className="modal-overlay" onClick={() => setSelectedNgo(null)}>
                        <div className="modal-container" onClick={(e) => e.stopPropagation()}>
                            <button className="modal-close" onClick={() => setSelectedNgo(null)}>
                                <svg viewBox="0 0 24 24" width="24" height="24">
                                    <path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                                </svg>
                            </button>

                            <div className="modal-image-section">
                                <img
                                    src={selectedNgo.imageUrl || "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&h=600&fit=crop"}
                                    className="modal-image"
                                    alt={selectedNgo.ngoName}
                                />
                            </div>

                            <div className="modal-content">
                                <div className="modal-header">
                                    <h2 className="modal-title">{selectedNgo.ngoName}</h2>
                                    <span className="modal-badge">Est. {selectedNgo.foundationYear}</span>
                                </div>

                                <div className="modal-details">
                                    <div className="detail-row">
                                        <svg viewBox="0 0 24 24" className="detail-icon">
                                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                                        </svg>
                                        <div>
                                            <strong>Address</strong>
                                            <p>{selectedNgo.address}</p>
                                        </div>
                                    </div>

                                    <div className="detail-row">
                                        <svg viewBox="0 0 24 24" className="detail-icon">
                                            <path d="M15 11V5l-3-3-3 3v2H3v14h18V11h-6zm-8 8H5v-2h2v2zm0-4H5v-2h2v2zm0-4H5V9h2v2zm6 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V9h2v2zm0-4h-2V5h2v2zm6 12h-2v-2h2v2zm0-4h-2v-2h2v2z"/>
                                        </svg>
                                        <div>
                                            <strong>Location</strong>
                                            <p>{selectedNgo.city}, {selectedNgo.state}</p>
                                        </div>
                                    </div>

                                    <div className="detail-row">
                                        <svg viewBox="0 0 24 24" className="detail-icon">
                                            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                                        </svg>
                                        <div>
                                            <strong>Email</strong>
                                            <p>{selectedNgo.email}</p>
                                        </div>
                                    </div>

                                    <div className="detail-row">
                                        <svg viewBox="0 0 24 24" className="detail-icon">
                                            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                                        </svg>
                                        <div>
                                            <strong>Phone</strong>
                                            <p>{selectedNgo.phone}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="modal-description">
                                    <h3>About This Organization</h3>
                                    <p>{selectedNgo.description || "This organization is dedicated to making a positive impact in the community through various initiatives and programs."}</p>
                                </div>

                                <button
                                    className="modal-donate-btn"
                                    onClick={() => navigate("/donate", { state: { ngo: selectedNgo } })}
                                >
                                    <svg viewBox="0 0 24 24" className="donate-icon">
                                        <path d="M20 6h-2.18c.11-.31.18-.65.18-1a2.996 2.996 0 0 0-5.5-1.65l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 11 8.76l1-1.36 1 1.36L15.38 12 17 10.83 14.92 8H20v6z"/>
                                    </svg>
                                    Make a Donation
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
}