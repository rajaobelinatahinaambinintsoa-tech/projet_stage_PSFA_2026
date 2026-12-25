interface ResultDisplayProps {
  result: number;
  unit: string;
  severity?: "normal" | "warning" | "danger";
  interpretation?: string;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({
  result,
  unit,
  severity = "normal",
  interpretation,
}) => {
  const getBgColor = () => {
    switch (severity) {
      case "danger":
        return "#ffebee";
      case "warning":
        return "#fff3e0";
      default:
        return "#e8f5e9";
    }
  };

  const getTextColor = () => {
    switch (severity) {
      case "danger":
        return "#c62828";
      case "warning":
        return "#ef6c00";
      default:
        return "#2e7d32";
    }
  };

  return (
    <div
      style={{
        marginTop: "20px",
        padding: "16px",
        borderRadius: "8px",
        backgroundColor: getBgColor(),
        border: `1px solid ${getTextColor()}`,
        textAlign: "center",
      }}
    >
      <span style={{ fontSize: "14px", color: "#555" }}>
        Résultat calculé :
      </span>
      <div
        style={{ fontSize: "28px", fontWeight: "bold", color: getTextColor() }}
      >
        {result} <span style={{ fontSize: "18px" }}>{unit}</span>
      </div>
      {interpretation && (
        <p
          style={{
            margin: "8px 0 0 0",
            fontWeight: "500",
            color: getTextColor(),
          }}
        >
          {interpretation}
        </p>
      )}
    </div>
  );
};
