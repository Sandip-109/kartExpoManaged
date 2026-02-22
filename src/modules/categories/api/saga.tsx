import { call, put, takeEvery } from "redux-saga/effects";
import { fetchCategoriesData } from "./api";
import { setData, setError, setLoading } from "./slice";
import { GET_CATEGORIES } from "./constants";

function* fetchCategoriesApiData(): Generator<any, void, any> {
    try {
        yield put(setLoading(true));
        const data = yield call(fetchCategoriesData);
        yield put(setData(data));
    } catch (error: unknown) {
        if (error instanceof Error) {
            yield put(setError(error.message));
        } else {
            yield put(setError("An unknown error occurred"));
        }
    }
}

function* categoriesSata() {
    yield takeEvery(GET_CATEGORIES, fetchCategoriesApiData);
}

export default categoriesSata;
