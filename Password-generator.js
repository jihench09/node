const generatepassword=require('generate-password')
function generateRandomPassword (){
    const password=generatepassword.generate(
        {
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
    excludeSimilarCharacters: true
  }
    )
    console.log('mot de passe generé', password)
    return password
}
generateRandomPassword()