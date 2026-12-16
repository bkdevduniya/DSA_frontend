import { useState } from "react";

const UserAvatar = ({ name, src, className, imageClassName, fallbackClassName }) => {
  const [failedSrc, setFailedSrc] = useState(null);
  const initial = typeof name === "string" && name.trim()
    ? Array.from(name.trim())[0].toLocaleUpperCase()
    : "U";

  return (
    <div
      className={className}
      role="img"
      aria-label={`${name || "User"} profile image`}
    >
      {src && failedSrc !== src ? (
        <img
          className={imageClassName}
          src={src}
          alt=""
          onError={() => setFailedSrc(src)}
        />
      ) : (
        <span className={fallbackClassName} aria-hidden="true">
          {initial}
        </span>
      )}
    </div>
  );
};

export default UserAvatar;
