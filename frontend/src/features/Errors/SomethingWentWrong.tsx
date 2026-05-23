import { Box, Button, Container, Typography } from "@mui/material";
import React from "react";
import { Link } from "react-router";

const SomethingWentWrong: React.FC = () => {
  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          py: 6,
        }}
      >
        <Typography variant="h1" component="h1" gutterBottom>
          Something Went Wrong
        </Typography>
        <Typography variant="h5" component="h2" gutterBottom>
          Oops! Something went wrong.
        </Typography>
        <Typography variant="body1" color="textSecondary" sx={{ mb: 4 }}>
          We're sorry, but something went wrong. Please try again later.
        </Typography>
        <Button variant="contained" component={Link} to="/">
          Go to Home
        </Button>
      </Box>
    </Container>
  );
};

export default SomethingWentWrong;
