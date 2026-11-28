import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { MenuItem } from '@mui/material'

export default function CreateTask({ onCreate }) {
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')

  const [titleError, setTitleError] = useState(false)
  const [categoryError, setCategoryError] = useState(false)

  function save() {
    if (!title.trim()) {
      setTitleError(true)
      return
    }

    if (!category.trim()) {
      setCategoryError(true)
      return
    }
    const data = {
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      completed: false
    }
    
    onCreate(data)
    // navigate() se usa porque la navegación es consecuencia de una acción, no de un clic en un enlace.
    navigate('/tasks')
  }

  return (
    <Paper sx={{ p: 3, maxWidth: 560 }}>
      <Typography variant="h5">
        New task
      </Typography>
      <Typography variant="subtitle1" sx={{ mb: 3, color: 'text.secondary' }}>
        * Indicates that the field is required
      </Typography>

      <Stack spacing={2}>
        <TextField
          label="Title*"
          value={title}
          error={titleError}
          helperText={titleError ? 'Title is required' : ' '}
          onChange={(e) => {
            setTitle(e.target.value)
            setTitleError(false)
          }}
        />

        <TextField
          label="Description"
          value={description}
          multiline
          minRows={3}
          onChange={(e) => setDescription(e.target.value)}
        />

        <TextField
          select
          label="Category*"
          value={category}
          error={categoryError}
          helperText={categoryError ? 'Category is required' : ' '}
          onChange={(e) => {
            setCategory(e.target.value);
            setCategoryError(false);
          }}
        >
          <MenuItem value="Important">Important</MenuItem>
          <MenuItem value="Urgent">Urgent</MenuItem>
          <MenuItem value="Priority">Priority</MenuItem>
        </TextField>

        <Stack direction="row" spacing={1}>
          <Button variant="contained" onClick={save}>
            Save
          </Button>
          <Button onClick={() => navigate('/tasks')}>Cancel</Button>
        </Stack>
      </Stack>
    </Paper>
  )
}
