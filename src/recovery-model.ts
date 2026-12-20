export type RecoveryStage = "idle" | "triage" | "agent" | "options" | "waiting" | "rebooked" | "refund-initiated";
export type RecoveryState = {
  stage: RecoveryStage;
  issue: "hotel-refusal" | "human-request";
  message: string;
  verified: boolean;
  goodwillUSD: number;
  elapsedHours: number;
};
export const GOODWILL_LIMIT_USD = 150;
export const GOODWILL_OFFER_USD = 75;
export const initialRecovery: RecoveryState = {stage:"idle",issue:"hotel-refusal",message:"",verified:false,goodwillUSD:0,elapsedHours:0};
export type RecoveryAction =
  | {type:"report";message:string;issue:"hotel-refusal"|"human-request"}
  | {type:"connect"} | {type:"verify"} | {type:"rebook"}
  | {type:"request-refund"} | {type:"simulate-deadline"} | {type:"accept-goodwill"};

// Deterministic demo routing. No machine-learning inference or external service.
export function classifySupport(message:string): "urgent" | "human" | "routine" {
  const text=message.toLowerCase().replace(/[’‘]/g,"'");
  const hypothetical=/\b(what if|what happens if|if i|if we|might|hypothetical)\b/.test(text);
  const negated=/\b(not|wasn't|weren't|never)\s+(denied|refused)\b/.test(text);
  const refusal=/denied\s+check[ -]?in|refused\s+check[ -]?in|hotel.{0,55}(refus|won't|will not|can't|cannot|no room)|booking.{0,30}(not|isn't).{0,15}honou?r|won't.{0,20}honou?r.{0,20}booking/.test(text);
  if(refusal&&!hypothetical&&!negated)return "urgent";
  if(/\b(human|person|agent|representative)\b/.test(text))return "human";
  return "routine";
}

export function recoveryReducer(state:RecoveryState, action:RecoveryAction):RecoveryState {
  switch(action.type){
    case "report": return state.stage==="idle"?{...initialRecovery,stage:"triage",message:action.message,issue:action.issue}:state;
    case "connect": return state.stage==="triage"?{...state,stage:"agent"}:state;
    case "verify": return state.stage==="agent"?{...state,stage:"options",verified:true,issue:"hotel-refusal"}:state;
    case "rebook": return state.verified&&["options","waiting"].includes(state.stage)?{...state,stage:"rebooked"}:state;
    case "request-refund": return state.stage==="options"&&state.verified?{...state,stage:"waiting"}:state;
    case "simulate-deadline": return state.stage==="waiting"&&state.verified?{...state,stage:"refund-initiated",elapsedHours:12}:state;
    case "accept-goodwill": return state.verified&&state.goodwillUSD===0?{...state,goodwillUSD:Math.min(GOODWILL_OFFER_USD,GOODWILL_LIMIT_USD)}:state;
    default:return state;
  }
}

export function recoveryStatus(state:RecoveryState):string {
  if(state.stage==="rebooked")return "Replacement stay confirmed";
  if(state.stage==="refund-initiated")return "Hotel refund initiated";
  if(state.stage==="waiting")return "Refund case in progress";
  if(state.stage!=="idle")return state.issue==="human-request"?"Human support in progress":"Hotel needs assistance";
  return "Confirmed";
}
