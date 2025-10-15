import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import type { CoinProps } from "../home";

interface RespData{
    data: CoinProps;
}

interface ErrorData{
    error: string;
}

type DataProps = RespData | ErrorData

export default function Detail() {

    const { cripto } = useParams();
    const navigate = useNavigate();

    const [coin, setCoin] = useState<CoinProps>();

    useEffect(() => {
        async function getCoin() {
            try{
                fetch(`https://rest.coincap.io/v3/assets/${cripto}`)
                .then(res => res.json())
                .then((data: DataProps) => {
                    
                    if("error" in data){
                        navigate("/")
                        return;
                    }
                    
                    const price = Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "USD"
                })

                const priceCompact = Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "USD",
                    notation: "compact"
                })

                const resultData = {
                    ...data.data,
                    formatedPrice: price.format(Number(data.data.priceUsd)),
                        formatedMarket: priceCompact.format(Number(data.data.marketCapUsd)),
                        formatedVolume: priceCompact.format(Number(data.data.volumeUsd24Hr))
                }

                setCoin(resultData);

                })
                
            }catch(err){
                console.log(err);
                navigate("/");
            }
        }
        getCoin();
    }, [cripto])

    return(
        <>
        <h1>Pagina de Detalhes</h1>
        </>
    )
}