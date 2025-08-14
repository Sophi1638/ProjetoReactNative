import { StyleSheet, Text, View } from "react-native"

export const Card = ({cep,logradouro,bairro,UF,Estado,Regiao}) => {
    return(
        <View style={style.card} showsVerticalScrollIndicator={false}>
            <View>
                <Text style={style.tituloValor}>CEP:</Text>
                <Text style={style.valor}>{cep}</Text>
            </View>
            <View>
                <Text style={style.tituloValor}>Logradouro:</Text>
                <Text style={style.valor}>{logradouro}</Text>
            </View>
            <View>
                <Text style={style.tituloValor}>Bairro:</Text>
                <Text style={style.valor}>{bairro}</Text>
            </View>
            <View>
                <Text style={style.tituloValor}>UF:</Text>
                <Text style={style.valor}>{UF}</Text>
            </View>
            <View>
                <Text style={style.tituloValor}>Estado:</Text>
                <Text style={style.valor}>{Estado}</Text>
            </View>
            <View>
                <Text style={style.tituloValor}>Regiao:</Text>
                <Text style={style.valor}>{Regiao}</Text>
            </View>
        </View>
    )
}

const style = Styles = StyleSheet.create({
    card:{
        width: '70%',
        padding:20,
        // atente-se: somente o elevation nao funciona em web nem ios
        boxShadow:'#b2b2b2ff 1px 1px 4px',
        // shadowColor:'#b2b2b2ff',
        // shadowOffset:{width:0,height:2},
        // shadowOpacity:0.5,
        // shadowRadius:2,
        borderRadius: 10,
        gap:20
    },

    tituloValor:{
        fontWeight:600
    }

})