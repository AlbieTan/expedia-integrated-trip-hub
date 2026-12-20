import {useState, type Dispatch} from "react";
import {ChatBubbleIcon, CheckCircledIcon, ClockIcon, HomeIcon, PersonIcon, ArrowRightIcon, ExclamationTriangleIcon, CardStackIcon} from "@radix-ui/react-icons";
import {KeyboardTextarea, useKeyboard} from "./mobile";
import {classifySupport, GOODWILL_LIMIT_USD, type RecoveryAction, type RecoveryState, recoveryStatus} from "./recovery-model";
import "./service-recovery.css";

type Props={state:RecoveryState;dispatch:Dispatch<RecoveryAction>;hotel:string;amount:number;dates:string;adults:number;onDone:()=>void;onBookings:()=>void;onArrival:()=>void};
const money=(value:number)=>"S$"+value.toLocaleString("en-SG");
export function RecoverySummary({state,onOpen}:{state:RecoveryState;onOpen:()=>void}){
 if(state.stage==="idle")return null;
 const resolved=state.stage==="rebooked";
 return <section className={"recovery-summary "+(resolved?"resolved":"")} aria-label="Service recovery case">
  <div className="recovery-kicker">{resolved?<CheckCircledIcon/>:<ExclamationTriangleIcon/>} HOTEL SUPPORT · DEMO</div>
  <h2>{recoveryStatus(state)}</h2><p>{resolved?"Tokyo Central Stay is confirmed at no extra cost. Your trip has been updated.":state.stage==="refund-initiated"?"Your refund has been initiated to the original payment method. A new stay is not booked.":state.issue==="human-request"?"Your request and trip details are ready for human support.":"Your hotel-refusal case stays with your trip. Human assistance is available."}</p>
  <button className="primary" onClick={onOpen}>{resolved?"View resolution":"Open my support case"}</button>
 </section>;
}

export default function ServiceRecovery({state,dispatch,hotel,amount,dates,adults,onDone,onBookings,onArrival}:Props){
 const keyboard=useKeyboard();
 const [message,setMessage]=useState("");const [reply,setReply]=useState("");
 const send=(text:string,forceHuman=false)=>{
  keyboard.hide();const route=forceHuman?"human":classifySupport(text);
  if(route==="routine"){setReply("I can help with your booking details. If you cannot check in now, choose ‘Hotel refused my booking’. You can also ask for a person at any time.");return;}
  dispatch({type:"report",message:text,issue:route==="urgent"?"hotel-refusal":"human-request"});setMessage("");
 };
 const terminal=["rebooked","refund-initiated"].includes(state.stage);
 const step=state.stage==="idle"?1:state.stage==="triage"?2:state.stage==="agent"?3:terminal?5:4;
 const caseContext=<div className="recovery-context"><HomeIcon width={20} height={20}/><div><strong>{hotel}</strong><span>{dates} · {adults} adults</span><small>Prepaid · {money(amount)} · DEMO-10421</small></div></div>;
 return <section className="service-recovery" aria-label="Hotel service recovery">
  <div className="recovery-progress"><span>TRIP SUPPORT</span><span>{step} / 5 · {state.stage==="idle"?"Tell us":state.stage==="triage"?"Priority routing":state.stage==="agent"?"Human assistance":terminal?"Case outcome":"Resolve together"}</span></div>
  {caseContext}
  {state.stage==="idle"?<>
   <h3>Let’s get your trip back on track.</h3><p className="recovery-copy">Your booking details travel with your conversation. You won’t need to start again.</p>
   <button className="recovery-report" onClick={()=>send("The hotel refused my confirmed booking. I am at reception and was denied check-in.")}><ExclamationTriangleIcon width={21} height={21}/><span><strong>Hotel refused my booking</strong><small>I’m at the property and cannot check in</small></span><ArrowRightIcon/></button>
   <label className="field"><span>Or tell us what happened</span><KeyboardTextarea aria-label="Describe your support issue" rows={2} value={message} onChange={e=>setMessage(e.target.value)} placeholder="For example: I was denied check-in…"/></label>
   {reply&&<p className="support-bubble" role="status">{reply}</p>}
   <button className="primary" disabled={!message.trim()} onClick={()=>send(message)}>Send demo message</button>
   <button className="secondary full" onClick={()=>send(message||"I would like to speak to a person.",true)}><PersonIcon/> Talk to a person</button>
   <div className="chips"><button className="chip" onClick={onBookings}>View my bookings</button><button className="chip" onClick={onArrival}>Review arrival changes</button></div>
   <p className="recovery-disclaimer">Simulated travel-day scenario. No message is sent to Expedia.</p>
  </>:<>
   <div className="recovery-case-id"><span>CASE DEMO-SR-2041</span><span className={"recovery-pill "+(terminal?"complete":"")}>{terminal?"Outcome recorded":state.issue==="hotel-refusal"?"Urgent · Check-in disrupted":"Human requested"}</span></div>
   {state.stage==="triage"&&<>
    <h3>{state.issue==="hotel-refusal"?"You need a person. We’ve flagged it.":"Let’s connect you to a person."}</h3>
    <p className="recovery-copy">{state.issue==="hotel-refusal"?"Your report of denied check-in and this confirmed hotel booking have triggered priority human support.":"You asked for a human. We’ll pass on your message and trip details."}</p>
    <div className="recovery-handoff"><strong>Ready for your agent</strong><p>“{state.message}”</p><small>Booking reference, payment, travellers and chat summary included.</small></div>
    <button className="primary" onClick={()=>dispatch({type:"connect"})}>Connect to demo agent</button><p className="recovery-disclaimer">Routing uses demo rules, not live AI. No real queue or response time is promised.</p>
   </>}
   {state.stage==="agent"&&<>
    <div className="recovery-agent"><PersonIcon width={22} height={22}/><div><strong>Maya · Trip support</strong><span>Human agent · Simulated conversation</span></div></div>
    <div className="support-bubble reply">{state.issue==="hotel-refusal"?"Hi Alex. I have your booking and the conversation. I’m checking why the hotel cannot honour it and looking for a place for you to stay.":"Hi Alex. I have your booking and message. Let’s look at your request together. You can use the scenario control below to explore a verified hotel refusal."}</div>
    <div className="recovery-checklist"><p><CheckCircledIcon/> Confirmed prepaid booking located</p><p><ClockIcon/> {state.issue==="hotel-refusal"?"Checking hotel response and unused stay":"Reviewing your support request"}</p>{state.issue==="hotel-refusal"&&<p><HomeIcon/> Looking for alternative accommodation now</p>}</div>
    <div className="recovery-demo-controls"><span>SCENARIO CONTROL</span><p>Simulate the hotel confirming overbooking, with all four nights unused. This also confirms the booking is covered by the proposed pilot.</p><button className="secondary full" onClick={()=>dispatch({type:"verify"})}>Simulate verified supplier failure</button></div>
   </>}
   {state.stage==="options"&&<>
    <div className="recovery-agent"><PersonIcon width={21} height={21}/><div><strong>Maya has checked your case</strong><span>Supplier failure verified · Pilot eligible</span></div></div>
    <h3>A place to stay, or a refund review.</h3><p className="recovery-copy">The hotel has confirmed overbooking. All four nights are unused. Choose how you’d like us to help.</p>
    <div className="recovery-offer"><span className="recovery-pill complete">Equivalent stay · Demo availability</span><h4>Tokyo Central Stay</h4><p>Shinjuku · 4 nights · {adults} adults<br/>Same room count and dates as your original stay.</p><div className="recovery-price"><span>Additional cost to you</span><strong>S$0</strong></div><small>Your original {money(amount)} payment is applied to the replacement. No separate refund.</small><button className="primary" onClick={()=>dispatch({type:"rebook"})}>Accept replacement stay</button></div>
    <button className="secondary full" onClick={()=>dispatch({type:"request-refund"})}>Decline this stay & request a refund</button>
    <p className="recovery-disclaimer">You can keep getting accommodation assistance while the refund is reviewed.</p>
   </>}
   {state.stage==="waiting"&&<>
    <h3>Your refund case is open.</h3><p className="recovery-copy">Maya still owns your case. You don’t need to repeat the issue or wait to ask for a place to stay.</p>
    <div className="recovery-deadline"><ClockIcon width={24} height={24}/><div><strong>Resolution window · 12 hours</strong><span>Starts when the eligible claim is verified</span><small>Demo elapsed: 0h · Refund not initiated yet</small></div></div>
    <div className="recovery-checklist"><p><CheckCircledIcon/> Supplier failure and unused stay verified</p><p><CheckCircledIcon/> Participating prepaid hotel booking</p><p><CheckCircledIcon/> No earlier refund found in this scenario</p><p><ClockIcon/> Awaiting supplier remedy or deadline</p></div>
    <button className="secondary full" onClick={()=>dispatch({type:"rebook"})}>Accept the available replacement instead</button>
    <div className="recovery-demo-controls"><span>SCENARIO CONTROL</span><p>Advance to 12 hours with no accepted remedy. The eligible refund is initiated automatically under the proposed rule.</p><button className="primary" onClick={()=>dispatch({type:"simulate-deadline"})}>Simulate 12h without a resolution</button></div>
   </>}
   {state.stage==="rebooked"&&<>
    <div className="recovery-outcome"><CheckCircledIcon width={34} height={34}/><h3>You have a place to stay.</h3><p>Tokyo Central Stay · Shinjuku<br/>{dates} · {adults} adults</p><strong>Additional charge: S$0</strong><small>Replacement confirmation DEMO-REHOME-2041</small></div>
    <p className="recovery-copy">Your itinerary now points to the replacement hotel. The original stay is replaced, with its payment applied once. No refund is also issued. Any booked transfer destination still needs a separate check with Maya.</p>
   </>}
   {state.stage==="refund-initiated"&&<>
    <div className="recovery-outcome"><CardStackIcon width={34} height={34}/><h3>Your hotel refund is initiated.</h3><strong>{money(amount)} → Visa •••• 4242</strong><p>All four unused hotel nights. Other trip bookings are unaffected.</p><small>Refund reference DEMO-RF-2041 · Not received yet</small></div>
    <div className="recovery-checklist"><p><CheckCircledIcon/> Verified eligible claim</p><p><CheckCircledIcon/> 12h passed without an accepted remedy</p><p><CheckCircledIcon/> Refund initiated · Original payment method</p><p><ClockIcon/> Bank posting pending · Timing varies</p></div>
    <div className="attention-box"><ExclamationTriangleIcon/><p>A replacement stay is not booked. Maya can still help arrange accommodation.</p></div>
    <button className="secondary full" onClick={()=>setReply("Maya · Demo agent: I’ll help you choose a new stay. Your original hotel refund remains in progress; a new booking needs separate pricing and your approval. No second booking or charge is made in this demo.")}>Ask Maya for accommodation help</button>{reply&&<div className="support-bubble reply" role="status">{reply}</div>}
    <p className="recovery-disclaimer">Supplier recovery is handled separately under the proposed partner agreement. Recovery is not guaranteed; it does not delay this simulated traveller refund.</p>
   </>}
   {state.verified&&<div className="recovery-goodwill"><div className="recovery-kicker"><ChatBubbleIcon/> A LITTLE EXTRA FOR THE INCONVENIENCE</div><h4>{state.goodwillUSD?"US$75 OneKeyCash added":"Maya can offer US$75 OneKeyCash"}</h4><p>{state.goodwillUSD?"Recorded once in your demo account. Your refund or replacement is separate.":"Optional goodwill for future eligible travel. This does not replace your refund or immediate assistance."}</p>{!state.goodwillUSD&&<button className="secondary full" onClick={()=>dispatch({type:"accept-goodwill"})}>Accept goodwill credit</button>}<small>Proposed agent limit: US${GOODWILL_LIMIT_USD} per case. Demo credit in USD, separate from your SGD balance. No cash redemption; pilot-market availability assumed.</small></div>}
   {terminal&&<button className="primary" onClick={onDone}>Back to my trip</button>}
   {state.stage!=="triage"&&<details className="recovery-policy"><summary>Case history & proposed policy</summary><ol><li>Traveller report and booking passed to a human.</li>{state.verified&&<li>Agent verified supplier overbooking, unused stay and pilot eligibility.</li>}{state.stage==="waiting"&&<li>Traveller declined the proposed stay; refund case opened.</li>}{state.stage==="rebooked"&&<li>Traveller accepted the replacement; original payment transferred once.</li>}{state.stage==="refund-initiated"&&<><li>No accepted remedy within the 12h window.</li><li>Eligible refund initiated once; bank posting pending.</li></>}{state.goodwillUSD>0&&<li>US$75 goodwill credit accepted; separate from the hotel payment.</li>}</ol><p>Proposed pilot for participating prepaid hotels. Ambiguous evidence needs human review; ordinary cancellations and airline bookings are outside this scenario. Refund initiation is not a promise of bank receipt within 12 hours.</p></details>}
   <p className="recovery-disclaimer">Student concept · Simulated agent, supplier checks, replacement, credit and refund. No real funds or messages move.</p>
  </>}
 </section>;
}
