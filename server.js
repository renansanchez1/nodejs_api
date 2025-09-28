import express from 'express'
import pkg from '@prisma/client'
const { PrismaClient } = pkg

const prisma = new PrismaClient()
const app = express()
app.use(express.json())


app.post('/usuarios', async (req, res)=>{

    await prisma.user.create({
        data:{
            name: req.body.nome,
            email: req.body.email
        }
    })

    res.status(201).json(req.body)
})

app.get('/usuarios', async (req, res) =>{

    const users = await prisma.user.findMany()
    res.status(200).json(users)
})


app.put('/usuarios/:id', async (req, res)=>{
    await prisma.user.update({
        where: {
            id: req.params.id
        },
        data:{
            name: req.body.nome,
            email: req.body.email
        }
})

    res.status(201).json(req.body)
})

app.delete('/usuarios/:id', async(req, res)=>{
    await prisma.user.delete({
        where: {
            id: req.params.id
        }
    })
    res.status(200).json( {message: "deletado com sucesso" })
})

app.listen(3000)
