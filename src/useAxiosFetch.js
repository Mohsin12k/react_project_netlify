import { useState, useEffect } from 'react';
import axios from 'axios';

const useAxiosFetch = (dataUrl) =>{

    const [data, setData] = useState([]);
    const [fetchError, setFetchError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(()=>{
        // let source = axios.CancelToken.source();

        let source  = new AbortController(); // new modern method

        const fetchData = async(url) => {
            setIsLoading(true);

            try {
                // const response = await axios.get(url, {
                //     cancelToken: source.token

                const response = await axios.get(url, {
                    signal: source.signal
                });

                    setData(response.data);
                    setFetchError(null)

            } catch(err){
                if(err.name !== 'CanceledError'){
                    setData([]);
                    setFetchError(err.message);
                }
            } finally {
                setIsLoading(false);
            }
        }

        fetchData(dataUrl);

        // const cleanUp = () => {
            // source.cancel();
            
        //     source.abort();
        // } 

        return ()=> source.abort(); // new way

        // return cleanUp;
    },[dataUrl]);

    return {data, isLoading, fetchError}

}

export default useAxiosFetch;