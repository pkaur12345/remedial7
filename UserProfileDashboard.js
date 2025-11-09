import React, { useState } from "react";
import {
  User,
  Calendar,
  Heart,
  MessageCircle,
  Share2,
  TrendingUp,
  Mail,
  MapPin,
  ExternalLink,
} from "lucide-react";

const UserProfileDashboard = () => {
  const [activeTab, setActiveTab] = useState("activities");
  const [isFollowing, setIsFollowing] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [message, setMessage] = useState("");

  const userData = {
    name: "Sarah Anderson",
    username: "@sarah_codes",
    bio: "Full-stack developer passionate about creating beautiful user experiences. Coffee enthusiast ☕",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    coverImage:
      "https://images.unsplash.com/photo-1557683316-973673baf926?w=1200&h=300&fit=crop",
    location: "San Francisco, CA",
    website: "sarahcodes.dev",
    email: "sarah@example.com",
    joinDate: "January 2022",
    stats: {
      posts: 342,
      followers: 1284,
      following: 456,
    },
  };

  const activities = [
    {
      id: 1,
      content:
        "Just deployed my new portfolio website! Check it out and let me know what you think 🚀",
      timestamp: "2 hours ago",
      likes: 24,
      comments: 8,
      shares: 3,
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    },
    {
      id: 2,
      content:
        "Working on a new feature for my side project. Sometimes the best ideas come after a walk 🌳",
      timestamp: "5 hours ago",
      likes: 42,
      comments: 12,
      shares: 5,
    },
  ];

  const handleFollow = () => setIsFollowing(!isFollowing);
  const handleSendMessage = () => {
    if (message.trim()) {
      alert(`Message sent to ${userData.name}: "${message}"`);
      setMessage("");
      setShowMessageModal(false);
    }
  };

  return (
    <div style={styles.page}>
      {/* Cover Section */}
      <div style={styles.coverSection}>
        <img src={userData.coverImage} alt="Cover" style={styles.coverImg} />
      </div>

      {/* Profile Card */}
      <div style={styles.profileCard}>
        <div style={styles.profileLeft}>
          <img src={userData.avatar} alt="avatar" style={styles.avatar} />
        </div>

        <div style={styles.profileRight}>
          <h1 style={styles.name}>{userData.name}</h1>
          <p style={styles.username}>{userData.username}</p>
          <p style={styles.bio}>{userData.bio}</p>

          <div style={styles.meta}>
            <div style={styles.metaItem}>
              <MapPin size={16} /> <span>{userData.location}</span>
            </div>
            <div style={styles.metaItem}>
              <ExternalLink size={16} />{" "}
              <a href={`https://${userData.website}`} style={styles.link}>
                {userData.website}
              </a>
            </div>
            <div style={styles.metaItem}>
              <Calendar size={16} /> <span>Joined {userData.joinDate}</span>
            </div>
          </div>

          <div style={styles.actions}>
            <button
              onClick={handleFollow}
              style={isFollowing ? styles.following : styles.follow}
            >
              {isFollowing ? "Following" : "Follow"}
            </button>
            <button
              onClick={() => setShowMessageModal(true)}
              style={styles.message}
            >
              Message
            </button>
          </div>

          <div style={styles.stats}>
            <div style={styles.statItem}>
              <strong>{userData.stats.posts}</strong>
              <span>Posts</span>
            </div>
            <div style={styles.statItem}>
              <strong>{userData.stats.followers}</strong>
              <span>Followers</span>
            </div>
            <div style={styles.statItem}>
              <strong>{userData.stats.following}</strong>
              <span>Following</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.main}>
        <div style={styles.sidebar}>
          <div style={styles.card}>
            <h3>About</h3>
            <div style={styles.aboutList}>
              <div style={styles.aboutItem}>
                <User size={16} /> Full-stack Developer
              </div>
              <div style={styles.aboutItem}>
                <Mail size={16} /> {userData.email}
              </div>
              <div style={styles.aboutItem}>
                <TrendingUp size={16} /> Senior Level
              </div>
            </div>
          </div>
        </div>

        <div style={styles.feed}>
          {activities.map((act) => (
            <div key={act.id} style={styles.activityCard}>
              <div style={styles.activityHeader}>
                <img
                  src={userData.avatar}
                  alt="user"
                  style={styles.activityAvatar}
                />
                <div>
                  <strong>{userData.name}</strong> <br />
                  <small style={{ color: "#6b7280" }}>{act.timestamp}</small>
                </div>
              </div>
              <p style={styles.activityText}>{act.content}</p>
              {act.image && (
                <img src={act.image} alt="" style={styles.activityImg} />
              )}
              <div style={styles.engagement}>
                <button style={styles.iconBtn}>
                  <Heart size={16} /> {act.likes}
                </button>
                <button style={styles.iconBtn}>
                  <MessageCircle size={16} /> {act.comments}
                </button>
                <button style={styles.iconBtn}>
                  <Share2 size={16} /> {act.shares}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Message Modal */}
      {showMessageModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3>Send Message</h3>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`Message to ${userData.name}`}
              style={styles.textarea}
            />
            <div style={styles.modalActions}>
              <button
                onClick={handleSendMessage}
                disabled={!message.trim()}
                style={
                  !message.trim() ? styles.sendDisabled : styles.sendButton
                }
              >
                Send
              </button>
              <button
                onClick={() => setShowMessageModal(false)}
                style={styles.cancelButton}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* 🎨 CLEANER DESKTOP-READY STYLES */
const styles = {
  page: {
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif",
    backgroundColor: "#f8fafc",
    minHeight: "100vh",
    paddingBottom: "50px",
  },
  coverSection: {
    width: "100%",
    height: "220px",
    overflow: "hidden",
  },
  coverImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    filter: "brightness(0.9)",
  },
  profileCard: {
    display: "flex",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    margin: "-40px auto 30px auto",
    padding: "24px",
    maxWidth: "900px",
    alignItems: "center",
    gap: "32px",
  },
  profileLeft: { flexShrink: 0 },
  avatar: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    border: "4px solid white",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  profileRight: { flex: 1 },
  name: { fontSize: "1.8rem", marginBottom: "4px", color: "#111827" },
  username: { color: "#6b7280", marginBottom: "12px" },
  bio: { marginBottom: "12px", color: "#374151", lineHeight: "1.5" },
  meta: {
    display: "flex",
    gap: "16px",
    flexWrap: "wrap",
    fontSize: "0.9rem",
    color: "#6b7280",
    marginBottom: "16px",
  },
  metaItem: { display: "flex", alignItems: "center", gap: "6px" },
  link: { color: "#2563eb", textDecoration: "none" },
  actions: { display: "flex", gap: "12px", marginBottom: "16px" },
  follow: {
    padding: "8px 16px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  following: {
    padding: "8px 16px",
    background: "#e5e7eb",
    color: "#111827",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  message: {
    padding: "8px 16px",
    background: "white",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    cursor: "pointer",
  },
  stats: {
    display: "flex",
    gap: "32px",
    marginTop: "10px",
  },
  statItem: { display: "flex", flexDirection: "column", color: "#374151" },
  main: {
    maxWidth: "900px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "280px 1fr",
    gap: "24px",
    padding: "0 20px",
  },
  sidebar: { display: "flex", flexDirection: "column", gap: "24px" },
  card: {
    background: "white",
    borderRadius: "10px",
    padding: "20px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  },
  aboutList: { marginTop: "12px", color: "#374151" },
  aboutItem: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "8px",
    fontSize: "0.9rem",
  },
  feed: { display: "flex", flexDirection: "column", gap: "16px" },
  activityCard: {
    background: "white",
    borderRadius: "10px",
    padding: "16px",
    boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
  },
  activityHeader: { display: "flex", alignItems: "center", gap: "12px" },
  activityAvatar: { width: "42px", height: "42px", borderRadius: "50%" },
  activityText: { marginTop: "10px", color: "#1f2937" },
  activityImg: {
    marginTop: "10px",
    width: "100%",
    borderRadius: "8px",
    maxHeight: "280px",
    objectFit: "cover",
  },
  engagement: {
    display: "flex",
    gap: "20px",
    marginTop: "10px",
    color: "#6b7280",
  },
  iconBtn: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    border: "none",
    background: "none",
    cursor: "pointer",
    color: "#6b7280",
  },
  modalOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 50,
  },
  modal: {
    background: "white",
    borderRadius: "10px",
    padding: "20px",
    width: "90%",
    maxWidth: "400px",
  },
  textarea: {
    width: "100%",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    padding: "10px",
    minHeight: "80px",
    resize: "none",
    marginTop: "10px",
  },
  modalActions: {
    display: "flex",
    gap: "12px",
    marginTop: "12px",
  },
  sendButton: {
    flex: 1,
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "8px",
    cursor: "pointer",
  },
  sendDisabled: {
    flex: 1,
    background: "#d1d5db",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "8px",
  },
  cancelButton: {
    flex: 1,
    background: "white",
    color: "#374151",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    padding: "8px",
    cursor: "pointer",
  },
};

export default UserProfileDashboard;
