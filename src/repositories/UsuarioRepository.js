import Usuario from '../models/Usuario.js'
import RepositoryBase from './RepositoryBase.js'
import { Op } from 'sequelize';

const repository = new RepositoryBase(Usuario);

repository.findByEmailOrDni = async function (email, dni) {
    try {
        return await Usuario.findOne({
            where: {
                [Op.or]: [
                    { email: email },
                    { dni: dni }
                ]
            }
        })
    } catch(err){
        console.log('error en findByEmailOrDni')
        console.log(err)
        return null
    }
}

repository.findByEmail = async function (email) {
    try {
        return await Usuario.findOne({
            where: { email: email }
        })
    } catch(err){
        console.log('error en findByEmail')
        console.log(err)
        return null
    }
}

export default repository;