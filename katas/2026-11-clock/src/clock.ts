// Clock kata: a clock without dates. Hours wrap at 24, minutes roll into hours.
const MINUTES_PER_DAY = 24 * 60;

export class Clock {
  private readonly totalMinutes: number;

  constructor(hour: number, minute = 0) {
    const total = hour * 60 + minute;
    this.totalMinutes = ((total % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
  }

  toString(): string {
    const hours = Math.floor(this.totalMinutes / 60);
    const minutes = this.totalMinutes % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
  }

  plus(minutes: number): Clock {
    return new Clock(0, this.totalMinutes + minutes);
  }

  minus(minutes: number): Clock {
    return this.plus(-minutes);
  }

  equals(other: Clock): boolean {
    return this.totalMinutes === other.totalMinutes;
  }
}
