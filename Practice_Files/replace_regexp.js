let s = 'MRESZAG0220196more_horizSubmit Listing AgreementApartments-Multifamily Vacant/User-450620769Las Vegas, NVspeaker_notes'
s = s.replace('more_horiz','_').replace('speaker_notes',' ').replace('MRES','')
// s = s.replace(/more_horiz|speaker_notes|MRES/g," ")
let prop = 'Apartments-Multifamily Vacant/User-450620769'.replace('/','\/')+".*"
let regexp = new RegExp(prop,"i")
s = s.replace(regexp,'')
console.log(s)