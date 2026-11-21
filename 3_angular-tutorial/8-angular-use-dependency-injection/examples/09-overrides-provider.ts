const TOKEN_A = new InjectionToken<string>("token");
const TOKEN_B = new InjectionToken<string>("token");

const s = TOKEN_A === TOKEN_B; // false
