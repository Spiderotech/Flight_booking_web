import Login from "../../../application/useCase/user/Login.js"
import Createuser from "../../../application/useCase/user/Createuser.js"
import Googlelogin from "../../../application/useCase/user/Googlelogin.js"
import Createusergoogle from "../../../application/useCase/user/Createusergoogle.js"


const userController = (userauthRepositoryInf, userauthRepositoryImp, userauthServiceInt, userauthServiceImp) => {

    const dbrepository = userauthRepositoryInf(userauthRepositoryImp())
    const authService = userauthServiceInt(userauthServiceImp())


    const login = (req, res) => {
        const { email, password } = req.body
        Login(email, password, dbrepository, authService).then((response) => {
            console.log(response, "login");
            res.json(response)

        }).catch((err) => console.log(err))

    }

    const googlelogin = (req, res) => {
        const { email } = req.body
        Googlelogin(email, dbrepository, authService).then((response) => {
            res.json(response)

        }).catch((err) => console.log(err))

    }

    const usercreation = (req, res) => {

        const { name, email, password } = req.body


        Createuser(name, email, password, dbrepository, authService).then((response) => {
            console.log(response);
            res.json(response)

        }).catch((err) => console.log(err))




    }

    const usergoogle = (req, res) => {

        const { fullName, email } = req.body


        Createusergoogle(fullName, email, dbrepository, authService).then((response) => {
            console.log(response);
            res.json(response)

        }).catch((err) => console.log(err))




    }


   
 


    return {
       
        usercreation,
        login,
        googlelogin,
        usergoogle,
        

        

    }


}

export default userController