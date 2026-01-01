import { useState } from "react";

export default function Stars({
  maxLength,
  defultRating,
  userRate,
  setUserRate,
}) {
  let [tempUserRate, setTempUserRate] = useState(0);

  return (
    <>
      {Array.from({ length: maxLength }, (_, i) => (
        <button
          key={i}
          style={{ background: "none", border: "none" }}
          onMouseEnter={() => setTempUserRate(i + 1)}
          onMouseLeave={() => setTempUserRate(0)}
          onClick={() => setUserRate(i + 1)}
        >
          {tempUserRate ? (
            i < tempUserRate ? (
              <i className="fa-solid fa-star text-warning"></i>
            ) : (
              <i className="fa-regular fa-star text-warning"></i>
            )
          ) : i < userRate ? (
            <i className="fa-solid fa-star text-warning"></i>
          ) : (
            <i className="fa-regular fa-star text-warning"></i>
          )}
        </button>
      ))}
      <span className="text-warning ms-2">
        {tempUserRate || userRate || ""}
      </span>
    </>
  );
}
