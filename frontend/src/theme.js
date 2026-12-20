export const getTheme = (dark) => ({
  bg: dark ? "#0b0b0c" : "#f7f7f6",
  card: dark ? "#141416" : "#ffffff",
  surface: dark ? "#111113" : "#f0f0ee",
  text: dark ? "#f5f5f4" : "#111111",
  muted: dark ? "#8e8e93" : "#666660",
  border: dark ? "#262629" : "#e2e2de",
  inputBg: dark ? "#0b0b0c" : "#f7f7f6",
  // Primary pill button (solid white on dark, solid black on light)
  btnPrimaryBg: dark ? "#f5f5f4" : "#111111",
  btnPrimaryText: dark ? "#0b0b0c" : "#ffffff",
  // Secondary outlined pill button
  tagBg: dark ? "#1f1f22" : "#eaeae6",
  msgBg: dark ? "#202024" : "#eaeae6",
});