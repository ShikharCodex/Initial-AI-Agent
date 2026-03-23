export const tools = {
  getTime: () => {
    return new Date().toLocaleTimeString();
  },

  calculate: (expression) => {
    try {
      return eval(expression).toString();
    } catch {
      return "Invalid calculation";
    }
  },
};
