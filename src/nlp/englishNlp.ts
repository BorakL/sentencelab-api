import winkNLP, { type ItsFunction } from "wink-nlp";
import model from "wink-eng-lite-web-model";

const nlp = winkNLP(model);

export const its = nlp.its;

export const lemmaIts =
    nlp.its.lemma as unknown as ItsFunction<string>;

export default nlp;