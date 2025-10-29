const express  =require ('express');
const mongoose = require ('mongoose');
const cots = require ('cors');
const { MongoOIDCError } = require('mongodb');

const app = express();
app.use(cors());
app.use(express.json());

const MongoURI = '';
mongoose.connect(MongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("Conectado ao MongoDB com sucesso!"))
  .catch(err => console.error('Erro ao conectar ao MongoDB: ', err));

const relatorioSchema = new mongoose.Schema({
    titulo:String,
    tipo:String,
    ano:Number,
    status:String,
    data_envio:Date,
    responsavel:{
        nome:String,
        cargo:String,
        departamento:String
    },
    palavras_chave:[String],
    revisoes:[{
        revisado_por: String,
        comentario: String
    }]
});

const Relatorio = mongoose.model('Relatório',relatorioSchema);
app.post('./salvar-relatorio',async(requestAnimationFrame,res)=>{
 try{ 
    const dadosDoFormulario = requestAnimationFrame.body;
    const novoRelatorio = new Relatorio(dadosDoFormulario)
    await novoRelatorio.save();
    res.status(201).json({message:'Relatório salvo com sucesso!'});
    console.log('Relatório salvo: ', novoRelatorio.titulo);

 }catch(error){
    res.status(500).json({
        message:'Ocorreu um erro ao salvar o relatório.',
        error:error
    });
    console.error('Erro ao salvar: ', error);

 }
});

const PORT = 3000;
app.listen(PORT,() =>{
    console.log(`Servidor back-end rodando na porta ${PORT}`);
});