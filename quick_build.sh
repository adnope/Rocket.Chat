#!/bin/bash

set -e

REPO_ROOT=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
IMAGE_REF=${1:-adnope/rocketchat:8.0.1}

echo "==========================================="
echo "Quick Docker build"
echo "Image: ${IMAGE_REF}"
echo "==========================================="

export LOWERCASE_REPOSITORY=${IMAGE_REF%:*}
export DOCKER_TAG=${IMAGE_REF##*:}
export DENO_VERSION=1.43.5
export SHARP_IGNORE_GLOBAL_LIBVIPS=1
BUILD_DIR=${BUILD_DIR:-/tmp/build}
DIST_DIR=${DIST_DIR:-/tmp/dist}

echo "Building packages..."
yarn install
yarn build

echo "Building Meteor app..."
cd "${REPO_ROOT}/apps/meteor"

if ! command -v meteor &> /dev/null; then
    curl https://install.meteor.com | sh
fi

rm -rf "${DIST_DIR}" "${BUILD_DIR}"
meteor build --server-only --directory "${DIST_DIR}"

mkdir -p "${BUILD_DIR}"
cp -a "${DIST_DIR}/bundle" "${BUILD_DIR}/bundle"

cd "${REPO_ROOT}"

docker build \
  -t "${IMAGE_REF}" \
  -f apps/meteor/.docker/Dockerfile.debian \
  --build-arg DENO_VERSION=${DENO_VERSION} \
  "${BUILD_DIR}"

echo "Build done! Image: ${IMAGE_REF}"
