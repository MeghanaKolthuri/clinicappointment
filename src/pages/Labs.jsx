import Header from "../components/Header";

const Labs = () => {
  // Empty arrays for now
  const testResults = [];
  const individualResults = [];

  const noResults =
    testResults.length === 0 && individualResults.length === 0;

  return (
    <>
      <Header
        username="Meghana"
        onLogout={() => {
          window.location.href = "/";
        }}
      />

      <div style={{ padding: "34px 0" }}>
        <div className="container" style={{ maxWidth: "900px" }}>
          <h2 style={{ fontSize: "22px" }}>Labs</h2>

          <div className="card" style={{ marginTop: "18px" }}>
            {noResults ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "60px 20px",
                  color: "#64748b",
                  fontSize: "15px"
                }}
              >
                There are no results available yet.
              </div>
            ) : (
              <>
                {/* TEST RESULTS */}
                <div>
                  <h3 style={{ marginBottom: "10px" }}>Test Results</h3>
                  {testResults.map((result, index) => (
                    <div key={index} className="card" style={{ marginBottom: "10px" }}>
                      {result}
                    </div>
                  ))}
                </div>

                {/* INDIVIDUAL RESULTS */}
                <div style={{ marginTop: "24px" }}>
                  <h3 style={{ marginBottom: "10px" }}>
                    Individual Results
                  </h3>
                  {individualResults.map((result, index) => (
                    <div key={index} className="card" style={{ marginBottom: "10px" }}>
                      {result}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Labs;
