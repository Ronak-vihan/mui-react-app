import {
  Avatar,
  Box,
  Button,
  ButtonGroup,
  Fab,
  Modal,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { styled } from "@mui/material/styles";
import {
  DateRange,
  EmojiEmotionsOutlined,
  Image,
  PersonAdd,
  VideoCameraBack,
} from "@mui/icons-material";

const StyledModal = styled(Modal)({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

const UserBox = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginBottom: "20px",
});

const Add = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Tooltip title="Add">
        <Fab
          onClick={() => setOpen(true)}
          color="primary"
          aria-label="add"
          sx={{
            position: "fixed",
            bottom: 20,
            left: { xs: "calc(50% - 25px)", md: 30 },
          }}
        >
          <AddIcon />
        </Fab>
      </Tooltip>

      <StyledModal open={open} onClose={() => setOpen(false)}>
        <Box
          sx={{
            width: 400,
            bgcolor: "background.paper",
            color: "text.primary",
            p: 3,
            borderRadius: 5,
          }}
        >
          <Typography variant="h6" textAlign="center" color="gray">
            Create Post
          </Typography>

          <UserBox>
            <Avatar
              src="https://api.dicebear.com/7.x/adventurer/svg?seed=girl"
              sx={{ width: 30, height: 30 }}
            />
            <Typography fontWeight={500}>John Doe</Typography>
          </UserBox>

          <TextField
            fullWidth
            multiline
            rows={2}
            placeholder="What's on your mind?"
            variant="standard"
          />

          <Stack direction="row" gap={2} sx={{ mt: 2, mb: 1 }}>
            <EmojiEmotionsOutlined color="primary" />
            <Image color="secondary" />
            <VideoCameraBack color="success" />
            <PersonAdd color="error" />
          </Stack>

          <ButtonGroup fullWidth variant="contained">
            <Button>Post</Button>
            <Button sx={{ width: "100px" }}>
              <DateRange />
            </Button>
          </ButtonGroup>
        </Box>
      </StyledModal>
    </>
  );
};

export default Add;

// import {
//   Avatar,
//   Box,
//   Button,
//   ButtonGroup,
//   Fab,
//   Modal,
//   Stack,
//   TextField,
//   Tooltip,
//   Typography,
// } from "@mui/material";
// import React, { useState } from "react";
// import AddIcon from "@mui/icons-material/Add";
// import { styled } from "@mui/material/styles";
// import {
//   DateRange,
//   EmojiEmotions,
//   EmojiEmotionsOutlined,
//   Image,
//   PersonAdd,
//   Style,
//   VideoCameraBack,
// } from "@mui/icons-material";

// const StyledModal = styled(Modal)({
//   display: "flex",
//   alignItems: "center",
//   justifyContent: "center",
// });

// const UserBox = styled(Box)({
//   display: "flex",
//   alignItems: "center",
//   gap: "10px",
//   marginBottom: "20px",
// });

// const Add = () => {
//   const [open, setOpen] = useState(false);
//   return (
//     <>
//       <Tooltip
//         onClick={() => setOpen(true)}
//         title="Add"
//         sx={{
//           position: "fixed",
//           bottom: 20,
//           left: { xs: "calc(50% - 25px)", md: 30 },
//         }}
//       >
//         <Fab color="primary" aria-label="add">
//           <AddIcon />
//         </Fab>
//       </Tooltip>
//       <StyledModal
//         open={open}
//         onClose={() => setOpen(false)}
//         aria-labelledby="modal-modal-title"
//         aria-describedby="modal-modal-description"
//       >
//         <Box
//           sx={{
//             width: 400,
//             height: "auto",
//             backgroundColor: "background.paper",
//             color: "text.primary",
//             p: 3,
//             borderRadius: 5,
//           }}
//         >
//           <Typography
//             variant="h6"
//             sx={{ textAlign: "center", color: "gray" }}
//           >
//             Create Post
//           </Typography>
//           <UserBox>
//             <Avatar
//               src="https://api.dicebear.com/7.x/adventurer/svg?seed=girl"
//               sx={{ width: 30, height: 30 }}
//             />
//             <Typography fontweight={500} >
//               {" "}
//               John Doe
//             </Typography>
//           </UserBox>
//           <TextField
//             sx={{ width: "100%" }}
//             id="standard-multiline-static"
//             multiline
//             rows={2}
//             placeholder=" what's on your mind"
//             variant="standard"
//           />
//           <Stack direction="row" gap={2} sx={{ mt: 2, mb: 1 }}>
//             <EmojiEmotionsOutlined color="primary" />
//             <Image color="secondary" />
//             <VideoCameraBack color="success" />
//             <PersonAdd color="error" />
//           </Stack>
//           <ButtonGroup
//             fullWidth
//             variant="contained"
//             aria-label="Basic button group"
//           >
//             <Button>Post</Button>
//             <Button sx={{ width: "100px" }}>
//               {" "}
//               <DateRange />{" "}
//             </Button>
//           </ButtonGroup>
//         </Box>
//       </StyledModal>
//     </>
//   );
// };

// export default Add;
