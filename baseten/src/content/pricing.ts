export type TokenRow = {
  model: string;
  input: string;
  cache: string;
  output: string;
};

export type GpuRow = {
  gpu: string;
  memory: string;
  minute: string;
  hour: string;
};

export type LoopRow = {
  model: string;
  prefill: string;
  cached: string;
  sample: string;
  train: string;
};

export type RateRow = {
  item: string;
  rate: string;
};

export const tokenPricing: TokenRow[] = [
  { model: "bison-1", input: "$0.10", cache: "—", output: "—" },
  { model: "groundhog-1", input: "$0.035", cache: "—", output: "—" },
  { model: "mammoth-1", input: "$0.10", cache: "—", output: "—" },
  { model: "elephant-1", input: "$0.035", cache: "—", output: "—" },
  { model: "joey-1", input: "$0.01", cache: "—", output: "—" },
  { model: "Beam", input: "$0.40", cache: "$0.04", output: "$1.20" },
  { model: "Muse Spark Open", input: "$1.25", cache: "$0.15", output: "$4.25" },
  { model: "GLM-5.4", input: "$1.40", cache: "$0.18", output: "$4.40" },
  { model: "GLM-5.3 Fast", input: "$2.10", cache: "$0.21", output: "$6.60" },
  { model: "GLM-5.3", input: "$1.40", cache: "$0.14", output: "$4.40" },
  { model: "GLM-5.3-Flash", input: "$0.15", cache: "$0.03", output: "$0.50" },
  { model: "GLM-5.2 Fast", input: "$2.10", cache: "$0.21", output: "$6.60" },
  { model: "GLM-5.2", input: "$1.40", cache: "$0.14", output: "$4.40" },
  { model: "DeepSeek V4.1 Flash 1214 Fast", input: "$0.50", cache: "$0.01", output: "$2.00" },
  { model: "DeepSeek V4.1 Flash 1214", input: "$0.25", cache: "$0.005", output: "$1.00" },
  { model: "DeepSeek V4.1 Flash 1017 Fast", input: "$0.60", cache: "$0.014", output: "$2.40" },
  { model: "DeepSeek V4.1 Flash 1017", input: "$0.30", cache: "$0.007", output: "$1.20" },
  { model: "DeepSeek V4.1 Flash Fast", input: "$0.60", cache: "$0.014", output: "$2.40" },
  { model: "DeepSeek V4.1 Flash", input: "$0.30", cache: "$0.007", output: "$1.20" },
  { model: "DeepSeek V4 Pro 0813", input: "$1.32", cache: "$0.132", output: "$3.96" },
  { model: "DeepSeek-V4-Flash-0731", input: "$0.13", cache: "$0.028", output: "$0.26" },
  { model: "Kimi K3.1 Pro", input: "$2.00", cache: "$0.20", output: "$10.00" },
  { model: "Kimi K3", input: "$3.00", cache: "$0.30", output: "$15.00" },
  { model: "Nemotron 3.5 Super VL", input: "$0.20", cache: "$0.04", output: "$0.50" },
  { model: "NVIDIA Nemotron 3 Ultra", input: "$0.60", cache: "$0.12", output: "$2.40" },
  { model: "GPT OSS 120B", input: "$0.10", cache: "—", output: "$0.50" },
];

export const gpuPricing: GpuRow[] = [
  { gpu: "L4", memory: "24 GiB VRAM", minute: "$0.02833", hour: "$1.70" },
  { gpu: "A10G", memory: "24 GiB VRAM", minute: "$0.02012", hour: "$1.2072" },
  { gpu: "H100 MIG", memory: "40 GiB VRAM", minute: "$0.0625", hour: "$3.75" },
  { gpu: "H100", memory: "80 GiB VRAM", minute: "$0.10833", hour: "$6.50" },
  { gpu: "RTX-PRO-6000", memory: "96 GiB VRAM", minute: "$0.08333", hour: "$5.00" },
  { gpu: "B200", memory: "192 GiB VRAM", minute: "$0.16633", hour: "$9.98" },
  { gpu: "B300", memory: "288 GiB VRAM", minute: "$0.25", hour: "$15.00" },
  { gpu: "GB300", memory: "288 GiB VRAM", minute: "$0.31667", hour: "$19.00" },
];

export const loopPricing: LoopRow[] = [
  { model: "DeepSeek V4.1 Flash 1214", prefill: "$0.48", cached: "$0.10", sample: "$2.88", train: "$3.98" },
  { model: "DeepSeek V4.1 Flash 1017", prefill: "$0.48", cached: "$0.10", sample: "$2.88", train: "$3.98" },
  { model: "GLM-5.3", prefill: "$3.02", cached: "$0.60", sample: "$9.72", train: "$11.66" },
  { model: "GLM-5.3-Flash", prefill: "$0.67", cached: "$0.13", sample: "$1.69", train: "$4.46" },
  { model: "Qwen4-35B-A3B", prefill: "$0.12", cached: "$0.012", sample: "$0.96", train: "$0.65" },
  { model: "Qwen3.6 35B-A3B", prefill: "$0.36", cached: "$0.07", sample: "$1.07", train: "$1.71" },
  { model: "Inkling 2 Mini", prefill: "$0.15", cached: "$0.015", sample: "$0.50", train: "$1.50" },
];

export const sandboxCompute: RateRow[] = [
  { item: "CPU", rate: "$0.0655 / vCPU / hr" },
  { item: "Memory", rate: "$0.0211 / GiB RAM / hr" },
];

export const sandboxStorage: RateRow[] = [
  { item: "Snapshots", rate: "$0.20 / GiB / month" },
  { item: "Sandbox Volumes", rate: "$0.16 / GiB / month" },
];

export const sandboxImages: RateRow[] = [
  { item: "Images stored", rate: "$0.045 / GiB / month" },
  { item: "Builds", rate: "same price as a sandbox" },
];

export const pricingSections = [
  { id: "model-apis", label: "Model APIs" },
  { id: "dedicated-inference", label: "Dedicated Inference" },
  { id: "training", label: "Training" },
  { id: "sandboxes", label: "Sandboxes" },
] as const;
