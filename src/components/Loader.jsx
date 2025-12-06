import React from "react";

export default function Loader() {
    return (
        <div style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999
        }}>
            <div className="loader-spinner" style={{
                width: 60,
                height: 60,
                border: "6px solid gray-900",
                borderTop: "6px solid #000000",
                borderRadius: "50%",
                animation: "spin 1s linear infinite"
            }} />
            <style>{`
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
}
