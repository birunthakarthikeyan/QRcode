import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";
import "./QRCodeCard.css";

const QRCodeCard = () => {
  return (
    <Box className="qr-container">
      <Card className="qr-card" elevation={4}>
        <CardContent>
          <Box className="qr-image">
            <img src="/image-qr-code.png" alt="QR Code" />
          </Box>
          <Typography variant="h6" className="qr-title">
            Improve your front-end 
            skills by building projects
          </Typography>
          <Typography variant="body2" className="qr-subtitle">
            Scan the QR code to visit Frontend Mentor and take your coding skills to the next level!
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default QRCodeCard;
