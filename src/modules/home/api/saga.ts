import { fetchApiData } from "./api";
import { GET_HOME_CONTENT } from "./constants";
import { setData, setError, setLoading } from "./slice";
import { call, put, takeEvery } from "redux-saga/effects";

function* fetchApiDataSaga(): Generator<any, void, any> {
    try {
        yield put(setLoading(true));
        const data = yield call(fetchApiData);
        yield put(setData(data));
    } catch (error: unknown) {
        if (error instanceof Error) {
            yield put(setError(error.message));
        } else {
            yield put(setError("An unknown error occurred"));
        }
    }
}

function* homeSaga() {
    yield takeEvery(GET_HOME_CONTENT, fetchApiDataSaga);
}

export default homeSaga;
