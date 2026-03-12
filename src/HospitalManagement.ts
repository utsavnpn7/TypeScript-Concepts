interface Treatable {
  treatPatient(patientName: string): void;
}

interface Prescribable {
  prescribeMedication(medication: string, dosage: string): void;
}

interface Schedulable {
  getSchedule(): string[];
  addShift(shift: string): void;
}

abstract class Hospital_Staff implements Schedulable {
  public readonly staffId: string;
  private shift: string[] = [];
  protected name: string;
  protected department: string;
  constructor(staffId: string, name: string, department: string) {
    this.staffId = staffId;
    this.name = name;
    this.department = department;
  }
  protected getShift() {
    return this.shift;
  }

  clockIN() {
    console.log(`Staff Clocked in`);
  }
  clockOut() {
    console.log(`Staff Clocked out`);
  }
  getStaffInfo() {
    let staffinfo: {
      staffId: string;
      name: string;
      department: string;
      role: string;
    } = {
      staffId: this.staffId,
      name: this.name,
      department: this.department,
      role: this.getRole(),
    };
    return staffinfo;
  }
  abstract getRole(): string;
  getSchedule(): string[] {
    return this.getShift();
  }
  addShift(shift: string): void {
    this.getShift().push(shift);
  }
}

class Doctor extends Hospital_Staff implements Treatable, Prescribable {
  public readonly specialization: string;

  constructor(
    staffId: string,
    name: string,
    department: string,
    specialization: string,
  ) {
    super(staffId, name, department);
    this.specialization = specialization;
  }
  getRole(): string {
    return "Doctor";
  }
  treatPatient(patientName: string): void {
    console.log(`Doctor treats ${patientName}`);
  }
  prescribeMedication(medication: string, dosage: string): void {
    console.log(`Doctor prescribed medication ${medication + " " + dosage}`);
  }
}

class Nurse extends Hospital_Staff implements Treatable {
  public readonly ward: string;
  constructor(staffId: string, name: string, department: string, ward: string) {
    super(staffId, name, department);
    this.ward = ward;
  }
  getRole(): string {
    return "Nurses";
  }
  treatPatient(patientName: string): void {}
}

class Receptionist extends Hospital_Staff {
  public readonly deskNumber: number;
  constructor(
    staffId: string,
    name: string,
    department: string,
    deskNumber: number,
  ) {
    super(staffId, name, department);
    this.deskNumber = deskNumber;
  }
  getRole(): string {
    return `Receptionist`;
  }
}
let doctor = new Doctor("D001", "doctor1", "caridology", "cardiologist");
doctor.addShift("Monday 0800-1500");
doctor.getSchedule();
doctor.addShift("Tuesday 0500-2000");
console.log(doctor.getSchedule());
