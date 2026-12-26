---
title: "Getting a feel for how Transformers work"
category: "engineering"
summary: "A high-level walkthrough of what happens inside a transformer, from tokenization and embeddings to attention, MLPs, training, and inference."
tags: ["llms", "transformers", "ai"]
---

More I learn about LLMs, more I am convinced they are art. ART. It's mind boggling the amount of complexity and things going on behind the scenes for a chatbot to reply with Hello when you send it a Hello.

In this blog, we'll try to break down and understand what really goes on inside a transformer. SOTA models are too complex and mostly a black box, so we'll focus on getting a FEEL of things rather than going into nuances, and simplify things for ease of understanding.

100% understanding at 90% accuracy is better than 90% understanding with 100% accuracy for complex things like this.

Let's say you give an input, "The capital of France is" and let's try to go over what happens exactly in this case.

## 1. Tokenization

LLMs don't understand English in the way humans do. Computers don't understand English and are generally more comfortable with numbers.

So the first step is to translate the input into some generic understandable form for computers, which is called Tokenization.

The idea is, we'll represent the input as a bunch of smaller units called tokens, where each token is assigned a number (token ID) mapped to the model's vocabulary.

So we first break the input into tokens. How?

This can be done in multiple ways. You can either treat each word as a token, each character as a token, or subwords as tokens.

The idea is, we want to get a set of tokens that can help represent the entire vocabulary, even words that don't exist. For example, "Hey, can you please chatgptfy my ppt".

This is called Tokenization. It breaks the input into smaller units, which can be complete words, parts of words, or punctuation.

Word-level tokenization would require an enormous vocabulary to accommodate different words, variations, names and spellings. Character-level tokenization would produce very long sequences, making it computationally expensive for transformers to process relationships between tokens.

Subword tokenization provides a compromise: common words can be represented as single tokens, while less common words can be broken into smaller, reusable pieces.

Each resulting token is assigned an ID. For example, the input "The capital of France is" becomes a sequence of token IDs.

These IDs are what we'll use in the next step.

## 2. Embeddings

Once we break our text into tokens, we need a way to represent these tokens in a format that a computer can work with.

This is where embeddings come in.

An embedding is essentially a numerical representation of a token, represented as a vector containing multiple numbers.

Think of a simple two-dimensional coordinate system. We can represent any location using two numbers (x and y). Similarly, we can represent a token using thousands of numbers, placing it in a high-dimensional space.

What exactly is a dimension?

A dimension is simply one numerical value or component in this representation. So, if we have a vector with 3,000 numbers, we have 3,000 dimensions, with each dimension contributing to how the token is represented. These dimensions don't necessarily have individual meanings that humans can interpret.

The interesting part is that these representations aren't random. The model learns them during training by identifying patterns in how tokens are used.

For example, words like "car" and "truck" are related in meaning and often appear in similar contexts. Their embeddings may therefore have similar representations, whereas words like "car" and "banana" may have a different set of relationships.

In simple terms, embeddings give us a numerical representation of individual tokens that can capture patterns learned from how they are used. The transformer layers build on these representations to understand the context in which tokens appear.

**How do we get these embeddings?**

We have a learned embedding table, which we can simplify as a mapping between token IDs and embedding vectors.

Once we tokenize the input, every token is assigned a unique token ID. We use this ID to look up the corresponding embedding vector from the model's learned embedding table.

We do this for every token in our input, resulting in an embedding matrix.

So, if our input contains 5 tokens and each token has an embedding dimension of 3,000, we'll have a matrix of 5 × 3,000.

These representations are then passed forward to the next stage.

## 3. Positional information

There's one problem with embeddings.

We have numerical representations of every token, but how does the model know the order in which these tokens appear?

Consider these two sentences:

- The dog chased the cat.
- The cat chased the dog.

The same words are present, but the meaning is completely different because their positions have changed.

We need some way to incorporate positional information into the token representations so that the model knows the order in which tokens appear.

This is where positional encoding comes in.

**[PLEASE REVIEW]**

The model incorporates positional information using mechanisms such as positional embeddings or Rotary Position Embeddings (RoPE), depending on the architecture.

With positional embeddings, positional information is added to the token embeddings. With RoPE, positional information is incorporated into the Query and Key vectors inside the attention mechanism.

The idea is to give the model information about where each token appears in the sequence. This way, the model doesn't just know which tokens are present, but also their relative or absolute positions.

Once we have token representations with positional information, the model can start processing them through transformer layers.

## 4. Attention – How tokens communicate with each other

Now comes the interesting part.

The objective of attention is to allow tokens to exchange information with one another, so that their representations incorporate relevant contextual information.

Let's go back to our original example:

"The capital of France is"

If we look at the token "France", it is important for the model to understand its relationship with the other tokens in the sentence.

Similarly, the token "capital" needs to understand its relationship with "France".

The idea is that every token should be able to look at other relevant tokens and incorporate information from them.

In self-attention, we look for relationships between tokens, taking each token against the other. For n tokens, we have roughly n × n pairwise attention scores, which is why the attention computation grows with n².

But how exactly does this happen?

To achieve this, the model takes the input representations and multiplies them by three different learned weight matrices to generate Queries, Keys and Values.

Let's understand what these three things mean.

### Queries, Keys and Values

Think of it this way:

- Queries represent what a token is looking for in other tokens.
- Keys represent the information used to determine how relevant a token is to another token's query.
- Values represent the information that a token contributes when another token pays attention to it.

The model generates these three representations from the input embeddings using learned weight matrices.

The Query and Key vectors are used to calculate attention scores. These scores tell us how relevant one token is to another token.

The model then calculates attention scores by comparing each token's query with the keys of other tokens.

These scores are passed through a softmax function to obtain attention weights.

These weights determine how much information to retrieve from each token's value vector.

Finally, the model computes a weighted combination of the value vectors, resulting in updated token representations that incorporate contextual information.

Let's simplify this with an example.

Imagine we have three tokens:

"The", "capital", "France".

When calculating attention for the token "capital", the model generates a Query vector for it.

It compares this Query against the Key vectors of all the tokens.

Let's say the model determines that "France" is highly relevant to "capital". It assigns a higher attention weight to France's Value vector.

The model then uses these weights to combine the Value vectors and produce an updated representation of "capital".

This is how information gets exchanged between tokens.

**One important thing to remember:** Query and Key vectors help determine how relevant tokens are to one another. They don't contain the actual information that needs to be transferred. That's what Value vectors are for.

### Why do we need different Q, K and V matrices?

The attention mechanism uses three learned weight matrices to generate Queries, Keys and Values from the input representations.

These weight matrices are shared across all token positions within a particular attention head and layer, but different attention heads and transformer layers have their own learned projections.

Each transformer layer has its own set of learned attention weights. Otherwise, in every attention layer, we'd end up asking the same questions and looking for the same relationships.

The model learns different projections so that different layers can transform and process information differently.

### Multi-head attention

So far, we've looked at attention as one mechanism where tokens exchange information with one another.

But what if we want the model to look at different types of relationships simultaneously?

This is where multi-head attention comes in.

Instead of having just one set of Query, Key and Value projections, the model has multiple attention heads, each with its own learned projections.

Each head can learn to focus on different relationships between tokens.

For example, one head might learn to focus on relationships between subjects and verbs, while another might learn to focus on relationships between entities and their attributes.

These are just intuitive examples of what attention heads might learn, not fixed responsibilities assigned to them.

The outputs from these different attention heads are then combined to produce the final attention output.

This gives the model the ability to look at different aspects of the input simultaneously.

### Causal masking

There's one more important thing to understand about attention, especially when we're talking about GPT-style models.

Remember that our objective is to predict the next token.

If the input is "The capital of France is", the model needs to predict what comes next.

But imagine if the model could look at the entire sentence, including the answer, while learning to predict the next token. That would defeat the purpose.

This is where causal masking comes in.

Causal masking ensures that a token can only attend to itself and the tokens that appear before it. It cannot look at future tokens.

For example, when processing "The capital of France is", the token "capital" can look at "The" and itself, but it cannot look at "France" or anything that comes after it.

This ensures that the model learns to predict the next token using only the information available up to that point.

## 5. MLPs – Processing the information

Attention allows tokens to exchange information and incorporate relevant contextual information from other tokens.

However, exchanging information isn't sufficient. We also need a mechanism to process and transform the information available to each token.

This is where MLPs (Multi-Layer Perceptrons), also called feed-forward networks, come in.

An MLP is essentially a small neural network consisting of two linear layers with a non-linear activation function in between. This is the common structure used in many transformer architectures.

It takes the representation of each token, transforms it through these layers, and produces an updated representation.

Unlike attention, the MLP operates independently on each token position. However, the representations it receives have already been contextualised by attention.

An MLP applies learned transformations to recognise combinations of features and produce new representations.

These transformations can also contribute to retrieving learned factual and linguistic patterns encoded in the model's weights.

Think of attention as the mechanism that allows tokens to exchange information with one another.

The MLP, on the other hand, processes the information that is now available to each token.

Both are important. Attention allows tokens to incorporate information from other tokens, while MLPs transform the resulting representations.

## 6. Putting everything together – Transformer layers

So far, we've looked at attention and MLPs separately. Let's put them together.

A transformer consists of multiple layers stacked on top of one another.

Each layer consists primarily of an attention mechanism followed by an MLP.

The attention mechanism allows tokens to exchange contextual information, while the MLP independently transforms the representations of individual tokens.

The output of one transformer layer becomes the input for the next transformer layer.

Each layer progressively transforms the token representations, allowing them to incorporate more contextual information and learned patterns.

**[PLEASE REVIEW]**

There are two other important components inside transformer layers that we haven't discussed yet: residual connections and layer normalisation.

### Residual connections

A residual connection, also called a skip connection, is a direct path that carries the input of a neural network sub-layer around that sub-layer and adds it to the sub-layer's output.

The idea is simple: instead of completely replacing the existing representation, we add the output of the attention or MLP sub-layer to its original input.

This allows the network to retain existing information while learning additional transformations.

Why is this useful?

As we keep stacking multiple transformer layers, we don't want information to get lost as it passes through each layer. Residual connections provide a direct path for the original representations to carry forward.

They also make training deep networks easier by providing a more direct path for gradients to flow backwards during backpropagation.

In simple terms, rather than forcing every layer to learn an entirely new representation, we allow it to learn what needs to be changed or added to the existing representation.

### Layer normalisation

As representations pass through multiple transformer layers, their numerical values can change significantly.

Layer Normalisation helps stabilise these values by normalising the dimensions within each token's representation. It also applies learned scaling and shifting parameters.

For example, if a token is represented by a vector containing 3,000 numbers, Layer Normalisation operates across those 3,000 values for that token independently.

This helps maintain more consistent representations as they pass through the network, making the network easier to train.

### How do they fit into a transformer layer?

In a simplified pre-normalisation transformer layer, we can think of the process as:

1. Take the input representations.
2. Apply layer normalisation and pass the representations through attention.
3. Add the original input back to the attention output using a residual connection.
4. Apply another layer normalisation and pass the representations through the MLP.
5. Again, use a residual connection to add the MLP output to its original input.

The exact ordering of these operations depends on the transformer architecture.

And this process repeats across multiple transformer layers.

For example, GPT-3 175B has 96 such layers.

## 7. How are these weights learned?

We've talked about attention, MLPs, embeddings and transformer layers.

But where do all these learned weights actually come from?

Initially, the model's weights are randomly initialised.

During training, the model is given large amounts of text and learns to predict the next token.

Let's take our example:

"The capital of France is"

The model processes the input and predicts what it thinks the next token should be.

A cross-entropy loss function measures how well the model predicts the actual next token.

If the model predicts the wrong token or assigns a low probability to the correct token, the loss will be higher.

Backpropagation calculates gradients for the model's parameters, including the attention, MLP and embedding weights.

If you don't know backpropagation, in very simple terms, a neural network makes a prediction, and a loss function measures how far that prediction is from the actual answer (in our case, the correct next token). We want to minimise this loss, which means we need to update the weights of the neural network.

Now, how do we know which weights to change and by how much? This is where backpropagation comes in. It calculates how changing each weight would affect the loss function.

An optimiser uses these gradients to update the weights and minimise the loss.

Imagine you're walking downhill trying to reach the lowest point. The gradients tell you the slope of the ground and, by moving in the opposite direction of the gradient, which way is downhill. The optimiser decides how big a step to take.

If your steps are too large, you might keep jumping over the lowest point. If they're too small, it'll take forever to get there.

One important parameter here is the learning rate, which controls how big these updates should be.

This process is repeated across enormous amounts of training data until the model learns useful patterns and representations. This is how the model learns its embeddings, attention projections, MLP weights and other parameters.

Once training is complete, these learned weights are used during inference to generate responses.

### How does the model learn to answer questions conversationally?

Predicting the next token on large amounts of text is how the model learns general language patterns. But how does it learn to behave more like a chatbot?

This is achieved through additional training stages such as supervised fine-tuning and preference optimisation.

During these stages, the model is trained on instruction-response examples and human preferences. The model's parameters are further updated to improve its responses and make them more useful and aligned with what users expect.

Therefore, MLPs aren't specifically responsible for chat behaviour. They are a fundamental component of the transformer architecture, used during both training and inference.

## 8. Inference – How does the model generate a response?

Now that we've understood how a transformer works and how it learns, let's go back to our original example.

"The capital of France is"

We start with tokenization and embedding lookup. The resulting representations are passed through multiple transformer layers. Each layer consists of attention and MLP components.

Each layer progressively transforms the token representations, allowing them to incorporate contextual information and learned patterns.

Once the representations pass through all the transformer layers, we have the final hidden states.

But how do we actually get the next token from these representations?

**[PLEASE REVIEW]**

We take the final hidden representation corresponding to the last input token and pass it through a final layer normalisation and an output projection, commonly called unembedding.

This maps the final hidden representation into a vector of scores called logits, with one score for every token in the model's vocabulary.

So, if the model has a vocabulary of 50,000 tokens, we'll get 50,000 scores.

Each score represents how strongly the model favours that particular token as the next token.

We then apply softmax to convert these scores into probabilities.

For example, the model might assign:

- Paris – 85%
- London – 5%
- Berlin – 3%
- Other tokens – 7%

These numbers are purely illustrative.

Using a decoding strategy, the model selects the next token.

In our example, it might select "Paris".

This token is appended to the input, and the model repeats the process to generate the remaining response.

So now our input becomes:

"The capital of France is Paris"

The model predicts the next token, then the next, and continues this process until it reaches an appropriate stopping condition.

This is how a transformer generates a response, one token at a time.

### What is temperature?

Fun fact, if you use an LLM API, you'll often see a parameter called temperature.

The mathematical representation is a little more complex, but in a nutshell, what it does is control how predictable or varied the next-token selection is.

Remember how we converted the logits into probabilities using softmax? Temperature modifies this probability distribution at runtime by scaling the logits before softmax is applied.

A lower temperature makes the most likely tokens more dominant, whereas a higher temperature makes the probability distribution more spread out, increasing the chances of picking a less likely token.

So, depending on the temperature, the model can produce more predictable or more varied responses.

One small distinction: temperature affects token selection when we're using sampling. If we're always choosing the highest-probability token, changing the temperature won't change which token gets selected.

## 9. Putting everything together

Let's quickly recap everything that happens when we send an input to an LLM.

1. **Tokenization:** Our input is broken down into smaller units called tokens. Each token is assigned a unique ID.

2. **Embedding:** We use these token IDs to look up their corresponding embedding vectors from the model's learned embedding table.

3. **Positional information:** We incorporate positional information so that the model knows the order in which tokens appear.

4. **Attention:** Tokens exchange information with one another through the attention mechanism. Queries and Keys determine relevance, while Values carry the information being transferred.

5. **MLPs:** The representations are independently transformed through feed-forward neural networks.

6. **Transformer layers:** Attention and MLPs work together across multiple transformer layers. Residual connections help preserve information, while layer normalisation helps stabilise representations.

7. **Output projection:** The final hidden representation is converted into logits, representing scores for every token in the vocabulary.

8. **Next-token prediction:** Softmax converts these scores into probabilities, and a decoding strategy selects the next token. Temperature can influence this selection when sampling is used.

9. **Repeat:** The selected token is appended to the input, and the process repeats until the response is complete.

And that's how a transformer works, at least at a high level.

A lot of complexity is hidden behind these seemingly simple steps, but hopefully this gives you a good feel for what's happening behind the scenes when you send a message to an LLM.

3Blue1Brown on YouTube is an excellent resource for learning about the basics.
