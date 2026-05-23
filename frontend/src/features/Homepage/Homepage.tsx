import { CircularProgress, Container, Stack } from "@mui/material";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";

const Homepage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  useEffect(() => {
    navigate("/chand/dashboard");
  }, [navigate]);

  return (
    <Container
      maxWidth="lg"
      sx={{
        display: "flex",
        justifyContent: "center",
        marginTop: "12rem",
      }}
    >
      <Stack
        sx={{
          alignItems: {
            lg: "center",
            xs: "flex-start",
          },
          textAlign: "left",
        }}
      >
        <h1>{t("home.welcome")}</h1>
        <p
          style={{
            margin: 0,
          }}
        >
          {t("home.description")}
        </p>
        <Stack
          spacing={2}
          direction={"row"}
          sx={{
            alignItems: "center",
            marginTop: "2rem",
          }}
        >
          <CircularProgress size={26} />
          <span>{t("home.loadingSpace")}</span>
        </Stack>
      </Stack>
    </Container>
  );
};

export default Homepage;
