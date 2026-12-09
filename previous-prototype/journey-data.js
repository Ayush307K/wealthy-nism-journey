const titles=['Programme started','Profile created','Profile approved','NISM exam','Exam cleared','ARN application','ARN attached'];
const data={
added:{label:'Just added',step:0,sub:'Profile setup needed',tone:'info',next:'Create your NISM profile. Your onboarding RM can help.',cta:'Create NISM profile',hint:'Opens NISM',date:'Added on',dateValue:'4 Nov 2026',rm:'Need help creating your NISM profile? Connect with your onboarding RM.',info:'Create your profile on NISM or ask your onboarding RM to guide you.',course:0,mocks:0},
pending:{label:'Profile created · Awaiting approval',step:1,sub:'Awaiting approval',tone:'waiting',next:'Start preparing while NISM reviews your profile.',cta:'Check profile approval',hint:'Opens NISM',date:'Submitted on',dateValue:'2 Nov 2026',rm:'Your RM can answer questions about your profile review.',info:'Your profile has been submitted. Continue your course and prepare for mock tests while approval is pending.',course:24,mocks:0},
disapproved:{label:'Profile created · Disapproved',step:1,sub:'Profile disapproved',tone:'danger',next:'Correct your profile documents and resubmit on NISM.',cta:'Correct NISM profile',hint:'Opens NISM',date:'Feedback received',dateValue:'3 Nov 2026',rm:'Your profile needs corrections. Connect with your RM for document assistance.',info:'Photograph does not meet specifications. Signature is not legible. Share revised documents with your RM if you need help.',course:24,mocks:0},
approved:{label:'Profile approved · Book exam',step:2,sub:'Profile approved',tone:'success',next:'Choose your exam date and test centre on NISM.',cta:'Book NISM exam',hint:'Opens NISM',date:'Approved on',dateValue:'3 Nov 2026',rm:'Your RM can help you understand exam booking and the preparation process.',info:'Your profile is approved. Book your NISM Series V-A examination when you’re ready.',course:62.5,mocks:4},
missing:{label:'Profile approved · Learning unavailable',step:2,sub:'Approved · Learning unavailable',tone:'waiting',next:'Book your exam. Contact your RM to restore learning access.',cta:'Book NISM exam',hint:'Opens NISM',date:'Approved on',dateValue:'3 Nov 2026',rm:'Learning is unavailable. Connect with your RM for course-access assistance.',info:'Your profile is approved, but learning information is unavailable. Missing activity has not been counted as zero.',course:null,mocks:null},
scheduled:{label:'Exam booked · Details available',step:3,sub:'Exam booked',tone:'info',next:'Prepare for 18 Nov. Check your booking and centre on NISM.',cta:'View exam booking',hint:'Opens NISM',date:'Exam date',dateValue:'18 Nov 2026',rm:'Your RM can assist with exam details and preparation questions.',info:'Your upcoming sitting is confirmed. Continue learning and take a mock to check your preparation.',course:62.5,mocks:4},
result:{label:'Exam completed · Result pending',step:3,sub:'Awaiting result',tone:'waiting',next:'Check your result on NISM. We’ll update after the next sync.',cta:'Check NISM result',hint:'Opens NISM',date:'Exam date',dateValue:'20 Oct 2026',rm:'Contact your RM if you need help with a delayed result update.',info:'Your exam date has passed. A confirmed result has not been received yet.',course:82,mocks:5},
failed:{label:'Exam result · Not cleared',step:3,sub:'Exam not cleared',tone:'danger',next:'Revise your preparation and book another exam attempt.',cta:'Book another attempt',hint:'Opens NISM',date:'Last exam',dateValue:'20 Oct 2026',rm:'Your RM can help you plan your next exam attempt.',info:'Your latest sitting was not cleared. Your profile remains approved; prepare and book a new sitting when ready.',course:82,mocks:5},
absent:{label:'Exam result · Not appeared',step:3,sub:'Did not appear',tone:'danger',next:'Choose a new exam date on NISM.',cta:'Rebook NISM exam',hint:'Opens NISM',date:'Missed sitting',dateValue:'20 Oct 2026',rm:'Contact your RM if you need help rebooking your exam.',info:'Your last sitting is marked “Not appeared”. Your completed profile milestones are preserved.',course:62.5,mocks:4},
rebooked:{label:'Exam rebooked · Previous attempt',step:3,sub:'Second attempt booked',tone:'info',next:'Prepare for your new sitting on 18 Nov.',cta:'View new booking',hint:'Opens NISM',date:'Next exam',dateValue:'18 Nov 2026',rm:'Your RM can guide you as you prepare for another attempt.',info:'Your next sitting is booked. Review your preparation and use mocks to track improvement.',course:82,mocks:5,history:true},
cleared:{label:'Exam cleared · ARN next',step:4,sub:'Exam cleared',tone:'success',next:'Connect with your RM to begin your ARN application.',cta:'Connect with RM',action:'rm',hint:'Choose phone, WhatsApp or email',date:'Passed on',dateValue:'20 Oct 2026',rm:'Your next step is the ARN application. Your RM will help with the requirements and submission process.',info:'Your official NISM result is passed. Review your result on NISM and contact your RM for the ARN application.',course:100,mocks:5},
applied:{label:'ARN application · Under review',step:5,sub:'ARN application submitted',tone:'waiting',next:'Ask your RM for an application update or any required documents.',cta:'Contact RM for update',action:'rm',hint:'Choose phone, WhatsApp or email',date:'Applied on',dateValue:'28 Oct 2026',rm:'Your RM can check application progress and help with additional document requests.',info:'Your ARN application has been submitted. Your RM can help you follow up; NISM does not manage the ARN application.',course:100,mocks:5},
attached:{label:'ARN attached · Complete',step:6,sub:'ARN attached',tone:'success',next:'Connect with your RM to start your Wealthy partner journey.',cta:'Connect with RM',action:'rm',hint:'Choose phone, WhatsApp or email',date:'Attached on',dateValue:'4 Nov 2026',rm:'Your ARN is attached. Your RM can guide your next steps on Wealthy.',info:'Your NISM-to-ARN journey is complete. Your relationship manager can help you get started.',course:100,mocks:5},
unknown:{label:'Unknown status',step:-1,sub:'Status unavailable',tone:'waiting'},notin:{label:'Not in programme',step:-1,sub:'Not enrolled',tone:'info'},error:{label:'Temporary loading error',step:-1,sub:'Unable to load',tone:'danger'}};

// Stage and learning payloads remain independent. All records below are preview fixtures.
const stageCopy={
 added:['Your advisor journey has begun','Create your candidate profile to get started with NISM. Your onboarding RM can guide you through the requirements.'],
 pending:['Your NISM profile is under review','Your profile has been submitted. You can keep learning while the review is in progress.'],
 disapproved:['Your profile needs a few corrections','NISM has shared feedback on your documents. Review the details below before resubmitting.'],
 approved:['You’re ready to book your NISM exam','Your candidate profile is approved. Choose a suitable date and test centre for your examination.'],
 missing:['Your profile is approved','You can proceed with exam booking. Learning information is temporarily unavailable.'],
 scheduled:['Your NISM exam is on the calendar','Your booking is confirmed. Open the details for your exam date, centre and attempt number.'],
 result:['Your exam result is awaited','A confirmed result has not been received yet. Your journey will move ahead once the result is available.'],
 failed:['Let’s prepare for your next attempt','This attempt wasn’t cleared. Your profile approval and completed learning are still in place.'],
 absent:['Let’s find another exam date','Your last sitting is marked as not appeared. You can book a new sitting when you’re ready.'],
 rebooked:['Your next exam attempt is booked','You have a fresh date to work towards. Your previous attempt is available in the details below.'],
 cleared:['You’ve cleared your NISM exam','You’re ready for the next part of your advisor journey: applying for your ARN.'],
 applied:['Your ARN application is in progress','Your application has been submitted. Your RM can help with updates and any additional documents.'],
 attached:['Your ARN journey is complete','Your ARN is attached to Wealthy. Your RM will help you get started with the next steps.']
};
Object.entries(stageCopy).forEach(([key,[headline,description]])=>Object.assign(data[key],{headline,description}));
data.bookingMissing={...data.scheduled,label:'Exam booked · Details unavailable',sub:'Booked · Details unavailable',tone:'waiting',headline:'Your booking is confirmed, details are pending',description:'We have your booked status, but the exam date and test centre could not be retrieved.',next:'Check the booking on NISM. Your RM can help if the details are still missing.',dateValue:null,rm:'Your RM can help you confirm the date and centre from your NISM booking.',noBookingDetails:true};
data.retakeUnknown={...data.failed,label:'Another attempt needed · Result unavailable',sub:'Retake needed · Result unavailable',tone:'waiting',headline:'Check your result before planning a retake',description:'Your journey indicates another attempt is needed, but the official result details are unavailable.',next:'Verify your result on NISM, then speak with your RM about the next attempt.',cta:'Check NISM result',noBookingDetails:true,rm:'Your RM can help verify the result and guide your next attempt.'};
const fallbackCopy={
 unknown:{label:'Journey status unavailable',sub:'Status unavailable',headline:'We’re checking your journey status',description:'We can’t confirm your current stage. Any available learning progress is shown below.',next:'Continue preparing, or contact your RM to confirm your next step.',cta:'Connect with RM',action:'rm',tone:'waiting'},
 error:{label:'NISM API error',sub:'Unable to fetch status',headline:'Your learning can continue',description:'We couldn’t fetch your latest NISM status. This does not reset your progress.',next:'Try fetching your status again, or contact your RM if the problem continues.',cta:'Try again',action:'retry',tone:'waiting'},
 empty:{label:'NISM API · Empty response',sub:'Status unavailable',headline:'Your NISM details aren’t available yet',description:'No journey details were returned. We haven’t assumed a stage or changed your progress.',next:'Try again, or ask your RM to help confirm your NISM details.',cta:'Try again',action:'retry',tone:'waiting'},
 credentials:{label:'NISM login · Incorrect credentials',sub:'Login needs attention',headline:'We couldn’t verify your NISM login',description:'NISM reported an issue with your login details. Your learning information is still available.',next:'Connect with your RM for help checking your NISM login details.',cta:'Connect with RM',action:'rm',tone:'danger'},
 allUnavailable:{label:'Journey and learning · Unavailable',sub:'Information unavailable',headline:'We’re unable to load your progress',description:'Journey and learning details are temporarily unavailable. Your progress has not been reset.',next:'Try again, or contact your RM for assistance.',cta:'Try again',action:'retry',tone:'waiting'},
 notin:{label:'Not in programme · Not enrolled',sub:'Not enrolled',headline:'Start your NISM journey',description:'You’re not currently enrolled in the programme.',next:'Speak with your onboarding RM about joining and the steps to get started.',cta:'Connect with RM',action:'rm',tone:'info'}
};
Object.entries(fallbackCopy).forEach(([key,value])=>{data[key]={...value,step:-1,course:key==='allUnavailable'||key==='notin'?null:62.5,mocks:key==='allUnavailable'||key==='notin'?null:4,rm:key==='credentials'?'Your RM can help you check your NISM login details and resolve the access issue.':'Your RM can help confirm your journey status and guide your next step.'}});
const scenarioOrder=['added','pending','disapproved','approved','missing','scheduled','bookingMissing','result','failed','retakeUnknown','absent','rebooked','cleared','applied','attached','unknown','error','empty','credentials','allUnavailable','notin'];
const milestones=['Programme started','NISM profile created','NISM profile approved','NISM exam','Exam cleared','ARN application submitted','ARN attached'];
function resolvePreviewJourney(response){
 if(response?.code==='INVALID_CREDENTIALS')return 'credentials';
 if(response?.error || response?.ok===false)return 'error';
 if(response?.enrolled===false)return 'notin';
 if(!response || !response.journey || (typeof response.journey==='object' && !Object.keys(response.journey).length))return 'empty';
 const key=response.journey.status;
 return scenarioOrder.includes(key)&&data[key].step>=0?key:'unknown';
}
function getPreviewLearning(state){
 if(state.course===null)return {available:false,progress:null,best:null,latest:null,mocks:null,practice:null,questions:null,accuracy:null,latestDate:null,modules:null};
 const hasMocks=state.mocks>0;
 return {available:true,progress:state.course,best:hasMocks?78:null,latest:hasMocks?72:null,mocks:state.mocks,practice:hasMocks?15:0,questions:hasMocks?450:0,accuracy:hasMocks?74.2:null,latestDate:hasMocks?'12 Oct 2026':null,modules:Math.floor(state.course/100*8)};
}
function previewStageFields(key){
 const d=data[key];
 if(d.step<0)return [['Source','NISM journey status'],['Learning data',key==='allUnavailable'?'Unavailable':'Separate from journey status']];
 const f=[[d.date,d.noBookingDetails?'Unavailable':d.dateValue]];
 if(d.step===0)f.push(['Advisor','Aditya Agarwal'],['Enrolment ID','WAP-2026-1048']);
 if(d.step===1)f.push(['NISM email','partner@example.com']);
 if(d.step===3)f.push(['Test centre',d.noBookingDetails?'Unavailable':'Bengaluru · Demo centre'],['Attempt',d.noBookingDetails?'Not confirmed':key==='rebooked'?'2nd attempt':'1st attempt']);
 if(d.step===2)f.push(['NISM email','partner@example.com']);
 if(d.step>=4)f.push(['NISM email','partner@example.com']);
 return f;
}
data.rebooked.previousAttempts=[{attempt:1,date:'20 Oct 2026',certification:'NISM Series V-A',result:'Not cleared'}];
function examHistory(key){
 return data[key].previousAttempts || [];
}

// Anonymous preview fixtures: no partner records or personal data are imported.
Object.assign(data.disapproved,{date:'Profile created on',description:'Your profile needs corrections. Check NISM for the feedback before resubmitting.',info:'Rejection feedback is not available in this data. Check your profile on NISM.'});
Object.assign(data.result,{sub:'Result unavailable',label:'Exam completed · Result unavailable',description:'Attendance is confirmed, but the official result is unavailable.',next:'Check your official result on NISM or ask your RM for help.'});
Object.assign(data.retakeUnknown,{sub:'Exam outcome unconfirmed',label:'Exam completed · Outcome unconfirmed',headline:'Your exam outcome needs confirmation',description:'The exam is marked completed, but attendance and result are unavailable.',next:'Check your official result before planning another attempt.'});
Object.assign(data.rebooked,{sub:'Next attempt booked',label:'Next attempt booked · Attempt 3',attempt:3});
data.profileUnknown={...data.pending,label:'Profile created · Approval unavailable',sub:'Approval status unavailable',headline:'Check your profile approval status',description:'Your profile is created, but its approval status could not be confirmed.',next:'Check your profile status on NISM. You can continue learning meanwhile.',cta:'Check profile status',rm:'Your RM can help confirm approval or resolve a NISM access issue.'};
data.refunded={...data.retakeUnknown,label:'Exam booking · Refunded',sub:'Exam booking refunded',headline:'Your exam booking is marked refunded',description:'This booking has a refunded status. It does not mean you failed the exam.',next:'Check the booking on NISM and connect with your RM before booking again.',cta:'Check booking on NISM',date:'Booking date',noBookingDetails:false,rm:'Your RM can help you verify the refunded booking and plan the next step.'};
data.rescheduled={...data.scheduled,label:'Exam booking · Rescheduled',sub:'Exam rescheduled',headline:'Your exam date has changed',description:'Your booking has been rescheduled. Check the current date and centre before your exam.',next:'Review your updated booking on NISM and prepare for your new date.',cta:'View updated booking',reschedules:1};
data.verification={...data.unknown,label:'Journey · Needs verification',sub:'Journey update needs verification',headline:'Let’s confirm your next step',description:'The available journey information does not agree. Your RM can help verify the latest update.',next:'Connect with your RM before acting on an unconfirmed stage.',rm:'Please ask your RM to verify the current journey stage and exam record.'};
data.credentialWarning={...data.approved,label:'Profile approved · Login needs attention',accessWarning:true,description:'Your last confirmed profile status is approved. We cannot verify newer updates until the login issue is resolved.',rm:'Connect with your RM to check your NISM login details.'};
data.rebooked.previousAttempts=[{attempt:1,date:'10 Sep 2026',certification:'NISM Series V-A',result:'Not cleared'},{attempt:2,date:'20 Oct 2026',certification:'NISM Series V-A',result:'Not cleared'}];
scenarioOrder.splice(scenarioOrder.indexOf('pending')+1,0,'profileUnknown');
scenarioOrder.splice(scenarioOrder.indexOf('scheduled')+1,0,'rescheduled');
scenarioOrder.splice(scenarioOrder.indexOf('failed')+1,0,'refunded');
scenarioOrder.push('verification','credentialWarning');

function resolveJourney(response){
 const r=response?.journey;
 if(response?.enrolled===false)return 'notin';
 if(!r||!Object.keys(r).length)return resolvePreviewJourney(response);
 if(r.source_conflict)return 'verification';
 // Confirmed later milestones must not regress because an older exam differs.
 if(r.arn_attached_at||r.status==='arn_attached')return 'attached';
 if(r.arn_applied_at||r.status==='arn_applied')return 'applied';
 if(r.passed_at||r.status==='exam_cleared')return 'cleared';
 if(r.state==='refunded')return 'refunded';
 if(r.state==='scheduled'||r.status==='exam_scheduled'){
  if(!r.exam_at||!r.centre)return 'bookingMissing';
  if(r.reschedule_count>0)return 'rescheduled';
  return r.attempt_no>1?'rebooked':'scheduled';
 }
 if(r.outcome==='pass')return 'cleared';
 if(r.outcome==='not_appeared'||r.attendance==='absentIcon')return 'absent';
 if(r.outcome==='fail')return ['nism_profile_created','added'].includes(r.status)?'verification':'failed';
 if(r.state==='completed'||r.status==='exam_failed')return r.attendance==='Appeared'?'result':'retakeUnknown';
 if(r.status==='nism_profile_created')return r.profile_status==='PENDING'?'pending':r.profile_status==='DISAPPROVED'?'disapproved':r.profile_status==='APPROVED'?'approved':'profileUnknown';
 if(r.status==='nism_profile_approved')return 'approved';
 return resolvePreviewJourney(response);
}
function needsCredentialHelp(record){
 return Boolean(record?.credential_invalid_at&&(!record.last_login_ok_at||Date.parse(record.credential_invalid_at)>=Date.parse(record.last_login_ok_at)));
}
function getLearning(state){
 const l=getPreviewLearning(state);
 // Questions and modules cannot be derived from practice sets or percentages.
 l.questions=state.questionsSourceConfirmed===true?state.questionsAttempted??null:null;l.modules=null;
 if(state.learning)return {...l,...state.learning};
 return l;
}
function stageFields(key){
 const d=data[key];
 if(d.fields)return d.fields;
 if(d.step<0)return [['Journey update','Not confirmed'],['Next step','Contact your RM']];
 const fields=[[d.date,d.noBookingDetails?'Unavailable':d.dateValue]];
 if(d.step===0)return [['Profile creation','Not started'],['Assistance','Onboarding RM']];
 if(d.step===1||d.step===2)fields.push(['NISM email','Unavailable']);
 if(d.step===3){
  fields.push(['Test centre',d.noBookingDetails?'Unavailable':'Bengaluru · Demo centre'],['Attempt',d.noBookingDetails?'Not confirmed':d.attempt||1]);
  if(key==='rescheduled')fields.push(['Rescheduled',d.reschedules+' time']);
  if(key==='result')fields.push(['Attendance','Appeared']);
  if(key==='retakeUnknown')fields.push(['Attendance','Not confirmed']);
 }
 return fields;
}

// Beta preview parity, verified in the Work browser on 4 Dec 2026.
// Keep database edge cases separately; these fixtures do not contain live users.
const betaPreviewStates={
 'programme-started':'added','profile-created':'profileCreated','profile-message':'profileMessage',
 'profile-approved':'approved','learning-unavailable':'missing','exam-booked':'scheduled',
 'exam-booked-no-details':'bookingMissing','result-pending':'result','exam-not-cleared':'failed',
 'result-unavailable':'retakeUnknown','exam-rebooked':'rebooked','exam-missed':'absent',
 'exam-cleared':'cleared','arn-applied':'applied','arn-attached':'attached','unknown-status':'unknown',
 'not-enrolled':'notin','load-error':'allUnavailable','no-team':'noTeam','loading':'loading'
};
data.profileCreated={...data.pending,label:'Profile created · No message',sub:'Profile created',headline:'Your NISM profile is created',description:'Your candidate profile is with NISM. You can keep learning in the meantime.',next:'Check your profile on NISM and keep preparing for your exam.',cta:'Check NISM profile',tone:'info'};
data.profileMessage={...data.profileCreated,label:'Profile created · NISM message',description:'NISM could not approve your profile: the photograph is unclear and the signature is not legible. Upload corrected copies on NISM.'};
Object.assign(data.added,{label:'Programme started'});
Object.assign(data.scheduled,{description:'Your booking is confirmed. Keep your exam details handy as you prepare for your sitting.',next:'Continue preparing and check your booking and centre on NISM.'});
Object.assign(data.result,{label:'Exam completed · Result pending',description:'Your exam date has passed. A confirmed result has not been received yet.'});
Object.assign(data.failed,{label:'Another attempt needed · Retake'});
Object.assign(data.retakeUnknown,{label:'Another attempt needed · Result unavailable',noBookingDetails:false});
Object.assign(data.rebooked,{label:'Exam booked · Retry confirmed',description:'You have a fresh date to work towards. Review your preparation and practise mocks before your next sitting.',next:'Review your preparation and practise mocks before your next sitting.'});
Object.assign(data.absent,{label:'Exam missed · Did not appear'});
Object.assign(data.cleared,{label:'Exam cleared'});
Object.assign(data.applied,{label:'ARN application submitted'});
Object.assign(data.attached,{label:'ARN attached · Journey complete'});
Object.assign(data.unknown,{label:'Journey in progress · Unknown status'});
Object.assign(data.allUnavailable,{label:'Loading error · Unable to load'});
data.noTeam={...data.scheduled,label:'Exam booked · No onboarding RM',noRM:true};
data.loading={label:'Loading',step:-1,loading:true,course:null,mocks:null};
const betaExamFields=(dateLabel,date,attempt=1)=>[[dateLabel,date],['Exam time','10:00 AM'],['Test centre','Bengaluru · Demo centre'],['Attempt',attempt]];
for(const key of Object.values(betaPreviewStates))data[key].fields=[];
for(const key of ['scheduled','noTeam'])data[key].fields=betaExamFields('Exam date','18 Nov 2026');
data.bookingMissing.fields=[['Attempt',1]];
data.result.fields=betaExamFields('Exam date','20 Oct 2026');
for(const key of ['failed','retakeUnknown'])data[key].fields=betaExamFields('Last exam','20 Oct 2026');
data.rebooked.fields=betaExamFields('Next exam','18 Nov 2026',3);
data.absent.fields=betaExamFields('Missed sitting','20 Oct 2026');
data.cleared.fields=[['Passed on','20 Oct 2026']];
const additionalScenarios=scenarioOrder.filter(key=>!Object.values(betaPreviewStates).includes(key));
scenarioOrder.splice(0,scenarioOrder.length,...Object.values(betaPreviewStates),...additionalScenarios);

// Corrections requested after beta comparison. Explicit source statuses take
// precedence over generic messages; missing data never implies pending or failure.
Object.assign(data.profileMessage,{description:'NISM has requested corrections to your profile. Review the feedback below before resubmitting.',rm:'Your RM can help you review the corrected documents before resubmission.',sub:'Profile disapproved',tone:'danger',headline:'Your profile needs a few corrections',next:'Correct your profile documents and resubmit on NISM. Your onboarding RM can help.',cta:'Correct NISM profile',feedback:'The photograph is unclear and the signature is not legible. Upload corrected copies on NISM.'});
Object.assign(data.profileCreated,{sub:'Approval status unavailable',tone:'waiting',headline:'Check your profile approval status',description:'Your profile is created, but its approval status could not be confirmed.',next:'Check your profile status on NISM. You can continue preparing meanwhile.',cta:'Check profile status'});
Object.assign(data.refunded,{sub:'Booking refunded'});
Object.assign(data.credentialWarning,{sub:'Profile approved',description:'Your last confirmed profile status is approved. Your learning progress is preserved while we restore the NISM connection.'});
data.zeroMock={...data.approved,label:'Learning · One mock with a valid zero score',mocks:1,learning:{best:0,latest:0,mocks:1}};
data.pastExam={...data.scheduled,label:'Exam booked · Exam date passed',dateValue:'3 Dec 2026',examAt:'2026-12-03T23:59:59+05:30',fields:betaExamFields('Exam date','3 Dec 2026')};
data.questionsVerified={...data.approved,label:'Learning · Verified questions attempted',questionsAttempted:170,questionsSourceConfirmed:true};
scenarioOrder.push('zeroMock','pastExam','questionsVerified');
// Future preview bookings keep upcoming and past-date scenarios separately testable.
for(const key of ['scheduled','noTeam','rebooked','rescheduled']){
 data[key].examAt='2026-12-18T10:00:00+05:30';data[key].dateValue='18 Dec 2026';
 if(data[key].fields)data[key].fields=data[key].fields.map(([label,value])=>[label,value==='18 Nov 2026'?'18 Dec 2026':value]);
}
function getDisplayState(state,now=Date.now()){
 if(state.examAt&&Date.parse(state.examAt)<now&&state.step===3&&['scheduled','noTeam','rebooked','rescheduled','pastExam'].some(key=>data[key]===state))return {...state,sub:'Exam date passed · Result not confirmed',tone:'waiting',headline:'Check your exam update',description:'Your booked exam date has passed. This does not confirm attendance or the outcome.',next:'Check your booking or official result on NISM. Your RM can help confirm the next step.',cta:'Check NISM result'};
 return state;
}

// Content audit: descriptions explain the recorded state; next steps carry the action.
const auditedCopy={
 added:{description:'Your programme has started. Your NISM profile still needs to be created.',next:'Create your NISM profile. Your onboarding RM can guide you.'},
 pending:{description:'Your NISM profile has been submitted and is awaiting approval.',next:'Continue preparing while NISM reviews your profile.',cta:'Check profile status'},
 profileCreated:{description:'Your NISM profile is created. Its approval status is unavailable.',next:'Check your profile status on NISM. You can continue learning meanwhile.'},
 profileUnknown:{description:'Your NISM profile is created. Its approval status is unavailable.',next:'Check your profile status on NISM. You can continue learning meanwhile.',fields:[]},
 profileMessage:{description:'NISM has disapproved your profile. The available feedback is shown below.',next:'Correct your profile and resubmit on NISM. Your RM can help.'},
 disapproved:{description:'NISM has disapproved your profile. Rejection feedback is unavailable here.',next:'Review the feedback on NISM, correct your profile and resubmit. Your RM can help.',fields:[]},
 approved:{description:'Your NISM profile is approved. An exam booking is not recorded yet.'},
 missing:{description:'Your NISM profile is approved. Learning data is currently unavailable.',next:'Book your exam on NISM. Ask your RM for help with the missing learning update.',rm:'Your RM can help check why learning data is unavailable.'},
 scheduled:{description:'Your exam booking is confirmed. The recorded details are shown below.',next:'Check your booking on NISM and continue preparing.'},
 noTeam:{description:'Your exam booking is confirmed. The recorded details are shown below.',next:'Check your booking on NISM and continue preparing.'},
 bookingMissing:{headline:'Your exam details are unavailable',description:'Your exam is marked booked, but the date and test centre are unavailable.',next:'Check your admission ticket on NISM. Your RM can help confirm the details.'},
 result:{label:'Exam date passed · Result unavailable',headline:'Your exam result is unavailable',description:'Your exam date has passed. Attendance and the official result are not confirmed.',next:'Check your official result on NISM. Your RM can help if it is unavailable.'},
 retakeUnknown:{label:'Exam completed · Outcome unconfirmed',description:'The exam is marked completed, but attendance and the result are unavailable.',next:'Check your official result before deciding your next step.',rm:'Your RM can help confirm the official exam outcome.'},
 failed:{description:'Your latest exam attempt was not cleared.',next:'Review your preparation and book another attempt on NISM.'},
 absent:{description:'Your last exam sitting is recorded as not appeared.',next:'Choose a new exam date on NISM.'},
 rebooked:{description:'Another exam attempt is booked. The new booking details are shown below.',next:'Check your new booking and continue preparing.'},
 rescheduled:{description:'Your exam booking has been rescheduled. The updated details are shown below.',next:'Check the updated date and centre on NISM.',fields:betaExamFields('Exam date','18 Dec 2026')},
 refunded:{description:'Your exam booking is marked refunded. This does not confirm an exam result.',next:'Check the booking on NISM. Speak with your RM before booking again.',fields:[]},
 cleared:{description:'Your official NISM result is passed. An ARN application is not recorded yet.'},
 applied:{description:'Your ARN application is recorded as submitted.',next:'Contact your RM for an application update or any document requests.'},
 attached:{description:'Your ARN is attached to Wealthy.',next:'Connect with your RM for your next steps as a Wealthy partner.'},
 unknown:{headline:'Your journey status is unavailable',description:'We can’t confirm your current stage. Available learning data is shown separately.',next:'Contact your RM to confirm your next step. You can continue learning meanwhile.'},
 empty:{headline:'Your journey details are unavailable',description:'No journey details are available. Your current stage cannot be confirmed.',next:'Try again, or ask your RM to check your journey details.',fields:[]},
 error:{headline:'Your journey status could not be loaded',description:'The latest NISM status could not be loaded. Available learning data is shown separately.',next:'Try again, or contact your RM if the issue continues.',fields:[]},
 credentials:{sub:'NISM connection needs attention',description:'Your NISM login could not be verified. Available learning data is shown separately.',next:'Connect with your RM for help with your NISM login.',fields:[]},
 credentialWarning:{headline:'Your last confirmed profile is approved',description:'Your last confirmed NISM profile status is approved. Newer updates are unavailable.',next:'Check your current profile status on NISM before booking.',cta:'Check profile status',fields:[]},
 verification:{description:'The profile and exam information do not agree, so the current stage cannot be confirmed.',next:'Ask your RM to verify your journey status before proceeding.',fields:[]},
 allUnavailable:{description:'Journey and learning data could not be loaded.',next:'Try again, or contact your RM for help.'},
 notin:{next:'Speak with your RM about joining the programme.'}
};
Object.entries(auditedCopy).forEach(([key,copy])=>Object.assign(data[key],copy));
for(const key of ['zeroMock','questionsVerified'])Object.assign(data[key],{description:data.approved.description,next:data.approved.next});
// Keep unused legacy copy from drifting from the text rendered on screen.
Object.values(data).forEach(state=>{if(!state.loading)state.info=state.description;});
