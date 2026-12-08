export const RESPONSE_SCHEMA = {
  "type": "object",
  "additionalProperties": false,
  "required": [
    "schemaVersion",
    "language",
    "summary",
    "pillars",
    "opportunities",
    "nextSteps",
    "missingInformation"
  ],
  "properties": {
    "schemaVersion": {
      "type": "string",
      "enum": [
        "1.0"
      ]
    },
    "language": {
      "type": "string",
      "enum": [
        "pt-BR",
        "en"
      ]
    },
    "summary": {
      "type": "string",
      "minLength": 1,
      "maxLength": 600
    },
    "pillars": {
      "type": "array",
      "maxItems": 4,
      "uniqueItems": true,
      "items": {
        "type": "string",
        "enum": [
          "management",
          "strategy",
          "marketing",
          "experiences"
        ]
      }
    },
    "opportunities": {
      "type": "array",
      "maxItems": 3,
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "title",
          "hypothesis",
          "recommendation"
        ],
        "properties": {
          "title": {
            "type": "string",
            "minLength": 1,
            "maxLength": 100
          },
          "hypothesis": {
            "type": "string",
            "minLength": 1,
            "maxLength": 300
          },
          "recommendation": {
            "type": "string",
            "minLength": 1,
            "maxLength": 350
          }
        }
      }
    },
    "nextSteps": {
      "type": "array",
      "maxItems": 3,
      "items": {
        "type": "string",
        "minLength": 1,
        "maxLength": 220
      }
    },
    "missingInformation": {
      "type": "array",
      "maxItems": 3,
      "items": {
        "type": "string",
        "minLength": 1,
        "maxLength": 180
      }
    }
  }
};

function valid(v,s) {
 if(s.enum && !s.enum.includes(v)) return false;
 if(s.type==='string') return typeof v==='string' && v.trim().length>0 && [...v].length >= (s.minLength??0) && [...v].length <= (s.maxLength??Infinity);
 if(s.type==='array') return Array.isArray(v) && v.length <= s.maxItems && (!s.uniqueItems || new Set(v).size===v.length) && v.every(x=>valid(x,s.items));
 if(s.type==='object') return v!==null && typeof v==='object' && !Array.isArray(v) && Object.keys(v).length===s.required.length && s.required.every(k=>Object.hasOwn(v,k)&&valid(v[k],s.properties[k]));
 return false;
}
export function parseDiagnosis(raw,language) {
 try { if(typeof raw==='string' && raw.length>12000) return null; const v=typeof raw==='string'?JSON.parse(raw):raw; return valid(v,RESPONSE_SCHEMA)&&v.language===language?v:null; } catch {return null;}
}
