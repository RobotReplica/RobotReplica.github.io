export const parameterHeaders = ["ACT", "DiT-D", "DiT-F", "SmolVLA", "X-VLA", "π₀", "π₀.₅", "MolmoAct2-SO100_101", "GR00T N1.7"];
export const parameterRows = [
  ["Training type", "From scratch", "From scratch", "From scratch", "Fine-tuning", "Fine-tuning", "Fine-tuning", "Fine-tuning", "Fine-tuning", "Fine-tuning"],
  ["Dataset size", "500 demos", "500 demos", "500 demos", "500 demos", "500 demos", "500 demos", "500 demos", "500 demos", "500 demos"],
  ["Batch size", "128", "128", "128", "128", "128", "16", "16", "16", "32"],
  ["Training steps", "40K", "40K", "40K", "40K", "40K", "40K", "40K", "40K", "40K"],
  ["GPUs", "2", "1", "1", "4", "4", "1", "1", "4", "4"],
  ["GPU type", "A6000 Ada", "H200", "H200", "A6000 Ada", "A6000 Ada", "H200", "H200", "A6000 Ada", "A6000 Ada"],
  ["Action chunk size", "32", "32", "32", "32", "32", "32", "32", "32", "32"],
  ["Number of action steps", "32", "24", "24", "32", "32", "32", "32", "32", "32"],
  ["Vision encoder", "Default", "Default", "Default", "Default", "Trainable", "Frozen", "Default", "Default", "Default"],
  ["Implementation", "LeRobot", "LeRobot", "LeRobot", "LeRobot", "LeRobot", "LeRobot", "LeRobot", "LeRobot", "LeRobot"],
  ["Learning rate", "Default", "Default", "Default", "Default", "Default", "Default", "Default", "Default", "Default"],
];
