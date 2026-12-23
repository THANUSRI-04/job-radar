import React from "react";
import {Link,useParams} from "react-router-dom";
function JobDetails(){

    const {category,jobId} = useParams();
    return(
        <>
        <div>
            <h1>Job details</h1>
            <p>Category:{category}</p>
            <p>Job ID:{jobId}</p>
        </div>
        </>
    );
}

export default JobDetails;