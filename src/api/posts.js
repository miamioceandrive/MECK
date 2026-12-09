import axios from 'axios'

const api = axios.create({
  baseURL: 'https://6b127c27346a7b14ea75192a.mockapi.io',
})

export async function getPosts() {
  const response = await api.get('/posts')
  return response.data
}

export async function createPost(post) {
  const response = await api.post('/posts', post)
  return response.data
}

export async function deletePost(id) {
  await api.delete(`/posts/${id}`)
}
