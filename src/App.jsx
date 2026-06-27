import React, { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, editTodo, removeTodo } from './config/redux-config/reducer/todoslice';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  List,
  Divider,
  AppBar,
  Toolbar
} from "@mui/material";


const App = () => {
  const todoRef = useRef();
  const dispatch = useDispatch();
  const selector = useSelector(state => state.todo);
  const addTodoReducer = (event)=>{
    event.preventDefault()
  
    dispatch(addTodo({
      title: todoRef.current.value
    }))
    console.log(selector);
    
    
    todoRef.current.value = ''
  }
  const deletTodo = (index)=>{
    dispatch(removeTodo({
      index: index
    }))
  }
  
  const edit = (index) => {
  const newTitle = prompt("Enter new title");

  if (newTitle) {
    dispatch(editTodo({
      index,
      title: newTitle
    }));
  }
};


 return (
  <Box
    sx={{
      minHeight: "100vh",
      background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
      display: "flex",
      flexDirection: "column",
    }}
  >
    {/* TOP APP BAR */}
    <AppBar
      position="static"
      sx={{
        background: "rgba(255,255,255,0.1)",
        backdropFilter: "blur(10px)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
      }}
    >
      <Toolbar>
        <Typography
          variant="h6"
          sx={{
            fontWeight: "bold",
            letterSpacing: 2,
          }}
        >
          📝 PRO TODO APP
        </Typography>
      </Toolbar>
    </AppBar>

    {/* CENTER CONTENT */}
    <Box
      sx={{
        flex: 1,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={10}
          sx={{
            p: 4,
            borderRadius: "20px",
            background: "rgba(255,255,255,0.95)",
            backdropFilter: "blur(10px)",
            boxShadow: "0 15px 35px rgba(0,0,0,0.3)",
          }}
        >
          {/* TITLE */}
          <Typography
            variant="h4"
            align="center"
            sx={{
              fontWeight: "bold",
              mb: 3,
              color: "#1e3c72",
            }}
          >
            My Todo List
          </Typography>

          {/* INPUT FORM */}
          <Box
            component="form"
            onSubmit={addTodoReducer}
            sx={{
              display: "flex",
              gap: 2,
              mb: 3,
            }}
          >
            <TextField
              fullWidth
              label="What do you want to do?"
              inputRef={todoRef}
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  "&:hover fieldset": {
                    borderColor: "#1e3c72",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#2a5298",
                  },
                },
              }}
            />

            <Button
              type="submit"
              variant="contained"
              sx={{
                px: 4,
                borderRadius: "12px",
                background: "linear-gradient(45deg,#1e3c72,#2a5298)",
                fontWeight: "bold",
                transition: "0.3s",
                "&:hover": {
                  transform: "scale(1.08)",
                  boxShadow: "0 10px 20px rgba(30,60,114,0.5)",
                },
              }}
            >
              ADD
            </Button>
          </Box>

          {/* LIST */}
          <List>
            {selector.map((item, index) => (
              <Paper
                key={item.id}
                elevation={4}
                sx={{
                  mb: 2,
                  p: 2,
                  borderRadius: "15px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background:
                    "linear-gradient(135deg,#fdfbfb,#ebedee)",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "17px",
                    fontWeight: 600,
                    color: "#333",
                  }}
                >
                  {item.title}
                </Typography>

                <Box sx={{ display: "flex", gap: 1 }}>
                  <Button
                    onClick={() => edit(index)}
                    variant="contained"
                    sx={{
                      borderRadius: "10px",
                      background:
                        "linear-gradient(45deg,#f7971e,#ffd200)",
                      color: "#000",
                      fontWeight: "bold",
                      "&:hover": {
                        transform: "scale(1.05)",
                      },
                    }}
                  >
                    Edit
                  </Button>

                  <Button
                    onClick={() => deletTodo(index)}
                    variant="contained"
                    sx={{
                      borderRadius: "10px",
                      background:
                        "linear-gradient(45deg,#ff416c,#ff4b2b)",
                      fontWeight: "bold",
                      "&:hover": {
                        transform: "scale(1.05)",
                      },
                    }}
                  >
                    Delete
                  </Button>
                </Box>
              </Paper>
            ))}
          </List>
        </Paper>
      </Container>
    </Box>
  </Box>
);
}

export default App
