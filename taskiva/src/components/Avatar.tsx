export function Avatar(props: { name: string; tone: string; size?: number }) {
  const size = () => props.size ?? 28;
  const initials = () =>
    props.name
      .split(" ")
      .slice(0, 2)
      .map((part) => part[0] ?? "")
      .join("")
      .toUpperCase();
  return (
    <span
      class="avatar"
      style={{
        width: `${size()}px`,
        height: `${size()}px`,
        background: props.tone,
        "font-size": `${Math.max(9, size() * 0.34)}px`,
      }}
      aria-hidden="true"
    >
      {initials()}
    </span>
  );
}

export function AvatarGroup(props: {
  people: { name: string; tone: string }[];
  extra?: string;
}) {
  return (
    <div
      class="t-avatar-group avatar-group"
      onMouseLeave={(event) => {
        const items = [...event.currentTarget.querySelectorAll<HTMLElement>(".t-avatar")];
        for (const item of items) {
          item.style.setProperty("--shift", "0px");
          item.style.setProperty("--scale-active", "1");
          item.style.transitionTimingFunction = "var(--avatar-ease-out)";
        }
      }}
    >
      {props.people.map((person, index) => (
        <div
          class="t-avatar"
          onMouseEnter={(event) => {
            const group = event.currentTarget.parentElement;
            if (!group) return;
            const items = [...group.querySelectorAll<HTMLElement>(".t-avatar")];
            items.forEach((item, i) => {
              const distance = Math.abs(i - index);
              const lift = -4 * 0.45 ** distance;
              item.style.transitionTimingFunction = "var(--avatar-ease-in)";
              item.style.setProperty("--shift", `${lift.toFixed(2)}px`);
              item.style.setProperty("--scale-active", i === index ? "1.05" : "1");
            });
          }}
        >
          <Avatar name={person.name} tone={person.tone} size={26} />
        </div>
      ))}
      {props.extra ? <span class="avatar-extra">{props.extra}</span> : null}
    </div>
  );
}
