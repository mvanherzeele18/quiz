const {onSchedule}=require("firebase-functions/v2/scheduler");
const {initializeApp}=require("firebase-admin/app");
const {getFirestore}=require("firebase-admin/firestore");
initializeApp();
exports.deleteParticipantNamesAndScores=onSchedule({schedule:"0 3 3 1 *",timeZone:"Europe/Brussels",region:"europe-west1"},async()=>{
 const db=getFirestore();
 // Remove all participant documents (names, answers and individual scores) in batches.
 while(true){
  const snap=await db.collectionGroup("participants").limit(400).get();
  if(snap.empty)break;
  const batch=db.batch();snap.docs.forEach(d=>batch.delete(d));await batch.commit();
 }
 // Clear score maps from all sessions as well.
 let cursor=null;
 while(true){
  let q=db.collection("sessions").orderBy("__name__").limit(400);
  if(cursor)q=q.startAfter(cursor);
  const snap=await q.get();if(snap.empty)break;
  const batch=db.batch();snap.docs.forEach(d=>batch.update(d.ref,{playerScores:{}}));await batch.commit();
  cursor=snap.docs[snap.docs.length-1];if(snap.size<400)break;
 }
});