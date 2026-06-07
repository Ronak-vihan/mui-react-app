import "./App.css";
import Sidebar from "./components/Sidebar";
import Feed from "./components/Feed";
import Rightbar from "./components/Rightbar";
import Navbar from "./components/Navbar";
import { Box, createTheme, Stack, ThemeProvider } from "@mui/material";
import Add from "./components/Add";
import { useState } from "react";

function App() {
  const [mode, setMode] = useState("light");

  const darkTheme = createTheme({
    palette: {
      mode,
      primary: {
        main: "#1565c0",
      },
    },
  });

  // const darkTheme = createTheme({
  //   palette: {
  //     mode: mode,
  //   },
  // });

  return (
    <ThemeProvider theme={darkTheme}>
      <Box
        bgcolor={"background.default"}
        color={"text.primary"}
        minHeight="100vh"
      >
        <Navbar />
        <Stack direction="row" spacing={2} sx={{ width: "100%" }}>
          <Box sx={{ flex: 1 }}>
            <Sidebar setMode={setMode} mode={mode} />
          </Box>
          <Box sx={{ flex: 4 }}>
            <Feed />
          </Box>

          <Box sx={{ flex: 2 }}>
            <Rightbar />
          </Box>
        </Stack>

        <Add />
      </Box>
    </ThemeProvider>
  );
}

export default App;
