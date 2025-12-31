import Header from "../components/Header";

const Messages = () => {
  const conversations = []; // empty for now

  return (
    <>
      {/* HEADER — THIS IS WHAT ENABLES HOME BUTTON */}
      <Header
        username="Meghana"
        onLogout={() => {
          window.location.href = "/";
        }}
      />

      <div style={{ padding: "34px 0" }}>
        <div className="container" style={{ maxWidth: "900px" }}>
          <h2 style={{ fontSize: "22px" }}>Messages</h2>

          {/* Top action */}
          <div
            style={{
              marginTop: "18px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <button className="primary">Send a Message</button>
          </div>

          {/* Main layout */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "260px 1fr",
              gap: "24px",
              marginTop: "24px"
            }}
          >
            {/* LEFT SIDEBAR */}
            <div className="card">
              <div style={{ fontWeight: 600, marginBottom: "12px" }}>
                Conversations
              </div>

              <div style={{ fontSize: "14px", color: "#374151" }}>
                <div style={{ padding: "8px 0", cursor: "pointer" }}>
                  ⭐ Bookmarked
                </div>
                <div style={{ padding: "8px 0", cursor: "pointer" }}>
                  🤖 Automated Messages
                </div>
                <div style={{ padding: "8px 0", cursor: "pointer" }}>
                  🗑 Trash
                </div>
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="card">
              {conversations.length === 0 ? (
                <div
                  style={{
                    textAlign: "center",
                    padding: "60px 20px",
                    color: "#64748b",
                    fontSize: "15px"
                  }}
                >
                  There are no conversations yet.
                </div>
              ) : (
                <div>
                  {/* Future conversation list */}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Messages;
