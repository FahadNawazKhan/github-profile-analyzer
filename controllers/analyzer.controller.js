import axios from 'axios'
export const getUserData = async (req, res) => {
    try {
        const { name } = req.params
        const BASE_URL = `https://api.github.com/`
        const response = await axios.get(BASE_URL + 'users/' + name)
        res.json({
            status: 200,
            Username: response.data.login,
            Name: response.data.name,
            Followers: response.data.followers,
            Following: response.data.following
        })
    }
    catch (err) {
        res.status(404).json({
            message: 'user not found'
        })
    }
}

export const getUserRepo = async (req, res) => {
    try {
        const { name } = req.params
        const BASE_URL = `https://api.github.com/`
        const response = await axios.get(BASE_URL + "users/" + name + '/repos')

        let languages = {}

        for (let i = 0; i < response.data.length; i++) {
            let lang = response.data[i].language

            if (!lang) continue

            if (languages[lang]) {
                languages[lang]++
            } else {
                languages[lang] = 1
            }
        }

        let keys = Object.keys(languages)

        let topLanguage = keys[0]
        let max = languages[topLanguage]

        for (let i = 1; i < keys.length; i++) {
            if (languages[keys[i]] > max) {
                max = languages[keys[i]]
                topLanguage = keys[i]
            }
        }
        // console.log(languages)
        // console.log(Object.keys(languages))

        res.json({
            status: 200,
            "Total repos": response.data.length,
            "Top Language": topLanguage,
        })
    } catch (error) {
        res.status(404).json({
            message: 'user not found'
        })
    }

}