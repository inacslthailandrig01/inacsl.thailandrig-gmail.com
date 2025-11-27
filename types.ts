export enum DifficultyLevel {
  STUDENT = "ระดับนักศึกษาพยาบาล (Nursing Student)",
  ASSISTANT = "ระดับผู้ช่วยพยาบาล (Practical Nurse / Assistant)",
  PROFESSIONAL = "ระดับพยาบาลวิชาชีพ (Registered Nurse)",
  INSTRUCTOR = "ระดับอาจารย์ผู้สอนทางการพยาบาล (Nursing Instructor)"
}

export interface ScenarioInput {
  diagnosis: string;
  procedures: string;
  symptoms: string;
  difficulty: DifficultyLevel;
}

export interface ScenarioState {
  stateName: string;
  patientStatus: string;
  vitalSigns: string;
  nursingCare: string;
  trigger: string;
  facilitatorNotes: string;
}

export interface GordonPattern {
  name: string;
  score: number; // 0, 1, 2
  notes: string;
}

export interface GeneratedScenarioData {
  title: string;
  department: string;
  targetGroup: string;
  developer: string;
  date: string;
  goal: string;
  objectives: string[];
  duration: {
    briefing: string;
    running: string;
    debriefing: string;
  };
  roles: string[];
  patientProfile: {
    name: string;
    age: string;
    gender: string;
    chiefComplaint: string;
    presentIllness: string;
    pastHistory: string;
    physicalExam: string;
    allergies: string;
    otherInfo: string;
  };
  equipment: string[];
  states: ScenarioState[];
  debriefing: {
    gathering: string[];
    analysis: string[];
    summary: string[];
  };
  references: string[];
}