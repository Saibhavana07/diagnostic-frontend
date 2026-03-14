import React from "react";

import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

function TestCard({ test }) {

 return (

  <Card sx={{ maxWidth: 300 }}>

   <CardContent>

    <Typography variant="h6">
      {test.testName}
    </Typography>

    <Typography variant="body2">
      {test.description}
    </Typography>

    <Typography variant="h6" color="primary">
      ₹ {test.price}
    </Typography>

    <Button variant="contained" sx={{marginTop:2}}>
      Book Test
    </Button>

   </CardContent>

  </Card>

 );

}

export default TestCard;