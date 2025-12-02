export default async function handler(req, res) {

  const { dish, category } = req.body;

  const prompt = `
You are a smart grocery + recipe assistant.

Dish: ${dish}
Priority: ${category}

Respond in this format:

### SHOPPING LIST
- item + short reason why it fits the category

### RECIPE
- Ingredients
- Step-by-step instructions
- Cooking time
- 1 tip for improving the dish
`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-4.1-mini",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 600
    })
  });

  const data = await response.json();
  res.json({ result: data.choices[0].message.content });
}