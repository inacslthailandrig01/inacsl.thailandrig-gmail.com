import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ScenarioInput, GeneratedScenarioData } from "../types";

const processApiKey = process.env.API_KEY;

if (!processApiKey) {
  console.error("API_KEY is not defined in the environment.");
}

const ai = new GoogleGenAI({ apiKey: processApiKey });

const scenarioSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "Creative title for the scenario (Thai)" },
    department: { type: Type.STRING, description: "Relevant hospital department (Thai)" },
    targetGroup: { type: Type.STRING, description: "Target audience based on difficulty (Thai)" },
    developer: { type: Type.STRING, description: "Name of developer (AI generated name or 'AI System')" },
    date: { type: Type.STRING, description: "Current date (Thai format)" },
    goal: { type: Type.STRING, description: "Main goal of the simulation (Thai)" },
    objectives: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of learning objectives (Thai)" },
    duration: {
      type: Type.OBJECT,
      properties: {
        briefing: { type: Type.STRING, description: "Duration string (e.g. 5 นาที)" },
        running: { type: Type.STRING, description: "Duration string (e.g. 15 นาที)" },
        debriefing: { type: Type.STRING, description: "Duration string (e.g. 20 นาที)" }
      }
    },
    roles: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of roles (Thai)" },
    patientProfile: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING, description: "Thai Name" },
        age: { type: Type.STRING },
        gender: { type: Type.STRING, description: "Thai Gender" },
        chiefComplaint: { type: Type.STRING, description: "Thai" },
        presentIllness: { type: Type.STRING, description: "Thai" },
        pastHistory: { type: Type.STRING, description: "Thai" },
        physicalExam: { type: Type.STRING, description: "Thai" },
        allergies: { type: Type.STRING, description: "Thai" },
        otherInfo: { type: Type.STRING, description: "Thai" }
      }
    },
    equipment: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of equipment (Thai)" },
    states: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          stateName: { type: Type.STRING, description: "State name (Thai)" },
          patientStatus: { type: Type.STRING, description: "Patient status description (Thai)" },
          vitalSigns: { type: Type.STRING, description: "Vital signs details" },
          nursingCare: { type: Type.STRING, description: "Required nursing care (Thai)" },
          trigger: { type: Type.STRING, description: "Trigger for next state (Thai)" },
          facilitatorNotes: { type: Type.STRING, description: "Notes for instructor (Thai)" }
        }
      }
    },
    debriefing: {
      type: Type.OBJECT,
      properties: {
        gathering: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Questions (Thai)" },
        analysis: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Questions (Thai)" },
        summary: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Questions (Thai)" }
      }
    },
    references: { type: Type.ARRAY, items: { type: Type.STRING }, description: "APA Style references" }
  },
  required: ["title", "goal", "objectives", "duration", "patientProfile", "states", "debriefing"]
};

export const generateScenario = async (input: ScenarioInput): Promise<GeneratedScenarioData> => {
  const prompt = `
    Act as a Nursing Education Expert in Thailand. Create a unique, detailed nursing simulation scenario based on the following input:
    - Diagnosis: ${input.diagnosis}
    - Required Nursing Procedures: ${input.procedures}
    - Chief Complaint/Symptoms: ${input.symptoms}
    - Difficulty Level: ${input.difficulty}

    **IMPORTANT:** All generated content MUST be in the **THAI LANGUAGE** (ภาษาไทย), suitable for Thai nursing education context.

    The output MUST strictly follow the INACSL Thailand RIG Scenario Template V.2 structure.
    
    Difficulty Adjustment:
    - If 'Student', focus on basic assessment, safety, and communication.
    - If 'Professional', include complex decision making, protocol adherence, and complications.
    - If 'Instructor', include subtle cues and high-level critical thinking requirements.

    Ensure the 'states' array describes the progression of the scenario (e.g., Baseline -> Deterioration -> Intervention -> Resolution).
    Ensure the debriefing questions follow the GAS model (Gathering, Analysis, Summarizing).
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: scenarioSchema,
        temperature: 0.7,
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response generated");
    }

    return JSON.parse(text) as GeneratedScenarioData;
  } catch (error) {
    console.error("Error generating scenario:", error);
    throw error;
  }
};