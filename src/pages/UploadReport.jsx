import { useState } from "react";

function UploadReport(){

const [bookingId,setBookingId] = useState("");
const [reportUrl,setReportUrl] = useState("");

const handleUpload = async(e)=>{

e.preventDefault();

const params = new URLSearchParams({
bookingId: bookingId,
reportUrl: reportUrl
});

const response = await fetch(
`http://localhost:9090/admin/upload-report?${params}`,
{
method:"POST"
}
);

if(response.ok){
alert("Report uploaded successfully");
}else{
alert("Error uploading report");
}

};

return(

<div>

<h2>Upload Report</h2>

<form onSubmit={handleUpload}>

<input
type="number"
placeholder="Booking ID"
value={bookingId}
onChange={(e)=>setBookingId(e.target.value)}
/>

<input
type="text"
placeholder="Report URL"
value={reportUrl}
onChange={(e)=>setReportUrl(e.target.value)}
/>

<button type="submit">Upload</button>

</form>

</div>

);

}

export default UploadReport;