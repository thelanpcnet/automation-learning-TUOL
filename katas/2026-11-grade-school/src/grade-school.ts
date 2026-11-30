// Grade School kata: keep a roster of students by grade, names sorted alphabetically.
export class GradeSchool {
  private readonly grades = new Map<number, string[]>();

  // { 1: ["Anna", "Peter"], 2: ["Jim"] }
  roster(): Record<number, string[]> {
    const result: Record<number, string[]> = {};
    for (const [grade, names] of this.grades) {
      result[grade] = [...names];
    }
    return result;
  }

  add(name: string, grade: number): void {
    for (const [existingGrade, names] of this.grades) {
      const index = names.indexOf(name);
      if (index === -1) continue;
      names.splice(index, 1);
      if (names.length === 0) this.grades.delete(existingGrade);
    }
    const names = this.grades.get(grade) ?? [];
    names.push(name);
    names.sort();
    this.grades.set(grade, names);
  }

  grade(grade: number): string[] {
    return [...(this.grades.get(grade) ?? [])];
  }
}
