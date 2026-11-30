// Robot Name kata: every robot gets a random unique name like "RX837".
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const MAX_NAMES = 26 * 26 * 1000;

export class Robot {
  private static usedNames = new Set<string>();

  private currentName: string | undefined;

  get name(): string {
    this.currentName ??= Robot.generateUniqueName();
    return this.currentName;
  }

  resetName(): void {
    this.currentName = Robot.generateUniqueName();
  }

  // forget all used names (used by tests to start clean)
  static releaseNames(): void {
    Robot.usedNames.clear();
  }

  private static generateUniqueName(): string {
    if (Robot.usedNames.size >= MAX_NAMES) throw new Error("All robot names are used");
    let name: string;
    do {
      name = Robot.randomName();
    } while (Robot.usedNames.has(name));
    Robot.usedNames.add(name);
    return name;
  }

  private static randomName(): string {
    const letter = () => LETTERS[Math.floor(Math.random() * LETTERS.length)];
    const digits = String(Math.floor(Math.random() * 1000)).padStart(3, "0");
    return `${letter()}${letter()}${digits}`;
  }
}
