const data = require('../data.json')

const { incrementUsage } = require('../services/usageInc')

const searchSymptoms = async (req, res) => {

    console.log(req.user.apiKey);

    try {
        const { keywords } = req.query;

        // console.log(keywords);

        if (!keywords) {
            return res.status(400).json({ error: "keywords query param is required" });
        }


        // chaning keywords into array 
        const keywordArray = keywords.split(',').map(k => k.trim().toLowerCase());
        // console.log(keywordArray);

        const filterData = (keywords, data) => {
            return data.diseases.filter(disease => {
                return keywords.some(keyword =>
                    disease.symptoms.includes(keyword) ||
                    disease.symptoms.toLowerCase().includes(keyword)
                );
            })
        }

        // console.log(filterData);
        const result = filterData(keywordArray, data);

        // console.log(result);

        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'No matching diseases found'
            });
        }

        await incrementUsage(req.user.apiKey)

        res.json({
            success: true,
            count: result.length,
            data: result
        })

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = { searchSymptoms };
