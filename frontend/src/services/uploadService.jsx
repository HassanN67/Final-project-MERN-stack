import api from './api'
import toast from 'react-hot-toast'

export const uploadService = {
  async uploadFile(file) {
    try {
      const formData = new FormData()
      formData.append('file', file)

      // Mock upload for demo
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      return {
        url: URL.createObjectURL(file),
        filename: file.name,
        size: file.size
      }
    } catch (error) {
      toast.error('File upload failed')
      throw error
    }
  },

  async uploadMultipleFiles(files) {
    try {
      const formData = new FormData()
      files.forEach(file => {
        formData.append('files', file)
      })

      // Mock upload for demo
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      return files.map(file => ({
        url: URL.createObjectURL(file),
        filename: file.name,
        size: file.size
      }))
    } catch (error) {
      toast.error('File upload failed')
      throw error
    }
  }
}